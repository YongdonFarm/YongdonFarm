package site.yongdonfarm.quest.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.quest.dto.request.ParentQuestCreateRequest;
import site.yongdonfarm.quest.dto.request.ParentQuestUpdateRequest;
import site.yongdonfarm.quest.dto.response.*;
import site.yongdonfarm.quest.entity.ChildQuest;
import site.yongdonfarm.quest.entity.ParentQuest;
import site.yongdonfarm.quest.entity.QuestStatus;
import site.yongdonfarm.quest.repository.ChildQuestImageRepository;
import site.yongdonfarm.quest.repository.ChildQuestRepository;
import site.yongdonfarm.quest.repository.ParentQuestRepository;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.entity.User;
import site.yongdonfarm.user.repository.ChildRepository;
import site.yongdonfarm.user.repository.UserRepository;

import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ParentQuestService {
    private final ChildRepository childRepository;
    private final UserRepository userRepository;
    private final ParentQuestRepository parentQuestRepository;
    private final ChildQuestRepository childQuestRepository;
    private final ChildQuestImageRepository childQuestImageRepository;
    private static final DateTimeFormatter REVIEW_DATE_FORMATTER =
            DateTimeFormatter.ofPattern("yyyyMMdd");

    @Transactional
    public void addReview(Long parentId, Long childId, Long parentQuestId, Integer review) {
        validateParentOwnsChild(parentId, childId);

        ChildQuest childQuest = childQuestRepository.findByChild_IdAndQuestIdAndStatus(
                        childId,
                        parentQuestId,
                        QuestStatus.REQUEST
                )
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_QUEST_NOT_FOUND));

        childQuest.completeReview(review);
    }

    public ParentQuestReviewResponse getReviewQuest(
            Long parentId,
            Long childId,
            Long parentQuestId
    ) {
        validateParentOwnsChild(parentId, childId);

        ChildQuest childQuest = childQuestRepository.findByChild_IdAndQuestIdAndStatus(
                        childId,
                        parentQuestId,
                        QuestStatus.REQUEST
                )
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_QUEST_NOT_FOUND));

        List<QuestImageResponse> questImages = childQuestImageRepository
                .findAllByChildQuest_Id(childQuest.getId())
                .stream()
                .map(img -> new QuestImageResponse(img.getImageUrl()))
                .toList();

        String completeDate = childQuest.getCompleteTime() == null
                ? null
                : childQuest.getCompleteTime().format(REVIEW_DATE_FORMATTER);

        return new ParentQuestReviewResponse(
                childQuest.getTitle(),
                childQuest.getReward(),
                completeDate,
                questImages
        );
    }

    public ParentQuestSearchResponse searchParentQuest(Long parentId, Long childId, String category) {
        validateParentOwnsChild(parentId, childId);

        Child child = childRepository.findById(childId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_NOT_FOUND));

        List<QuestItemResponse> quest = parentQuestRepository.findQuestItems(parentId, category);

        List<PublishedQuestItemResponse> waitQuests = childQuestRepository.findPublishedQuestItems(
                childId,
                category,
                QuestStatus.WAIT
        );

        List<PublishedQuestItemResponse> active = childQuestRepository.findPublishedQuestItems(
                childId,
                category,
                QuestStatus.ACTIVE
        );

        List<RequestQuestItemResponse> request = childQuestRepository.findRequestQuestItems(
                childId,
                category,
                QuestStatus.REQUEST
        );

        return new ParentQuestSearchResponse(
                child.getReviewScore(),
                quest,
                waitQuests,
                active,
                request
        );
    }

    @Transactional
    public void deletePublishedQuest(Long parentId, Long childId, Long questId) {
        validateParentOwnsChild(parentId, childId);

        ChildQuest childQuest = childQuestRepository.findByChild_IdAndQuestIdAndStatus(
                        childId,
                        questId,
                        QuestStatus.WAIT
                )
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_QUEST_NOT_FOUND));

        childQuestRepository.delete(childQuest);
    }

    @Transactional
    public void publishQuest(Long parentId, Long childId, Long questId) {
        validateParentOwnsChild(parentId, childId);

        ParentQuest parentQuest = parentQuestRepository.findByIdAndParentId(questId, parentId)
                .orElseThrow(() -> new GlobalException(ErrorCode.PARENT_QUEST_NOT_FOUND));

        validateDuplicatePublishedQuest(childId, parentQuest.getId());

        User child = userRepository.findById(childId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_NOT_FOUND));

        ChildQuest childQuest = ChildQuest.createChildQuest(
                child,
                parentQuest.getId(),
                parentQuest.getName(),
                parentQuest.getContent(),
                parentQuest.getCategory(),
                parentQuest.getReward()
        );

        childQuestRepository.save(childQuest);
    }


    @Transactional
    public void updateParentQuest(Long parentId, Long childId, Long questId,
                                  ParentQuestUpdateRequest request) {

        validateParentOwnsChild(parentId, childId);

        ParentQuest parentQuest = parentQuestRepository.findByIdAndParentId(questId, parentId)
                .orElseThrow(() -> new GlobalException(ErrorCode.PARENT_QUEST_NOT_FOUND));

        parentQuest.update(
                request.title(),
                request.content(),
                request.category(),
                request.reward()
        );
    }
    @Transactional
    public void createParentQuest(Long parentId, Long childId, ParentQuestCreateRequest request) {
        validateParentOwnsChild(parentId, childId);

        ParentQuest parentQuest = ParentQuest.createParentQuest(
                parentId,
                request.title(),
                request.content(),
                request.category(),
                request.reward()
        );

        parentQuestRepository.save(parentQuest);
    }

    public ParentQuestDetailResponse getParentQuest(Long parentId, Long childId, Long questId) {
        validateParentOwnsChild(parentId, childId);

        ParentQuest parentQuest = parentQuestRepository.findByIdAndParentId(questId, parentId)
                .orElseThrow(() -> new GlobalException(ErrorCode.PARENT_QUEST_NOT_FOUND));

        return ParentQuestDetailResponse.from(parentQuest);
    }

    private void validateParentOwnsChild(Long parentId, Long childId) {
        boolean exists = childRepository.existsByIdAndParent_Id(childId, parentId);
        if (!exists) {
            throw new GlobalException(ErrorCode.CHILD_NOT_FOUND);
        }
    }

    private void validateDuplicatePublishedQuest(Long childId, Long questId) {
        boolean exists = childQuestRepository.existsByChild_IdAndQuestIdAndStatus(
                childId,
                questId,
                QuestStatus.WAIT
        );

        if (exists) {
            throw new GlobalException(ErrorCode.DUPLICATE_CHILD_QUEST);
        }
    }
}
