package site.yongdonfarm.quest.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.quest.dto.request.ChildQuestReviewRequest;
import site.yongdonfarm.quest.dto.response.ChildQuestItemResponse;
import site.yongdonfarm.quest.dto.response.ChildQuestSearchResponse;
import site.yongdonfarm.quest.entity.ChildQuest;
import site.yongdonfarm.quest.entity.ChildQuestImage;
import site.yongdonfarm.quest.entity.QuestStatus;
import site.yongdonfarm.quest.repository.ChildQuestImageRepository;
import site.yongdonfarm.quest.repository.ChildQuestRepository;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.reader.ChildReader;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ChildQuestQueryService {

    private final ChildReader childReader;
    private final ChildQuestRepository childQuestRepository;
    private final ChildQuestImageRepository childQuestImageRepository;

    public ChildQuestSearchResponse searchQuests(AuthenticatedUser user, String status) {
        Long childId = user.userId();

        Child child = childReader.read(childId);
        QuestStatus questStatus = parseStatus(status);

        List<ChildQuest> quests =
                childQuestRepository.findQuestItemsByChildIdAndStatus(childId, questStatus);

        List<ChildQuestItemResponse> responses = quests.stream()
                .map(this::toResponse)
                .toList();

        return new ChildQuestSearchResponse(
                child.getReviewScore(),
                responses
        );
    }

    @Transactional
    public void updateQuestStatus(Long childId, Long questId, String status) {
        QuestStatus targetStatus = parseStatus(status);

        validateToggleTargetStatus(targetStatus);

        ChildQuest childQuest = childQuestRepository.findByChild_IdAndQuestId(childId, questId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_QUEST_NOT_FOUND));

        validateStatusTransition(childQuest.getStatus(), targetStatus);

        childQuest.updateStatus(targetStatus);
    }

    @Transactional
    public void requestQuestReview(Long childId, ChildQuestReviewRequest request) {
        ChildQuest childQuest = childQuestRepository.findByChild_IdAndQuestId(childId, request.questId())
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_QUEST_NOT_FOUND));

        validateReviewRequestStatus(childQuest);

        childQuest.requestReview();

        List<ChildQuestImage> images = request.imageUrl().stream()
                .map(imageUrl -> ChildQuestImage.createChildQuestImage(childQuest, imageUrl))
                .toList();

        childQuestImageRepository.saveAll(images);
    }

    private QuestStatus parseStatus(String status) {
        try {
            return QuestStatus.valueOf(status.toUpperCase());
        } catch (IllegalArgumentException | NullPointerException e) {
            throw new GlobalException(ErrorCode.INVALID_QUEST_STATUS);
        }
    }

    private void validateToggleTargetStatus(QuestStatus targetStatus) {
        if (targetStatus != QuestStatus.WAIT && targetStatus != QuestStatus.ACTIVE) {
            throw new GlobalException(ErrorCode.INVALID_QUEST_STATUS_CHANGE);
        }
    }

    private void validateStatusTransition(QuestStatus currentStatus, QuestStatus targetStatus) {
        boolean canChange =
                (currentStatus == QuestStatus.WAIT && targetStatus == QuestStatus.ACTIVE) ||
                        (currentStatus == QuestStatus.ACTIVE && targetStatus == QuestStatus.WAIT);

        if (!canChange) {
            throw new GlobalException(ErrorCode.INVALID_QUEST_STATUS_CHANGE);
        }
    }

    private void validateReviewRequestStatus(ChildQuest childQuest) {
        if (childQuest.getStatus() != QuestStatus.ACTIVE) {
            throw new GlobalException(ErrorCode.INVALID_REVIEW_REQUEST_STATUS);
        }
    }

    private ChildQuestItemResponse toResponse(ChildQuest quest) {
        if (quest.getStatus() == QuestStatus.COMPLETE) {
            return new ChildQuestItemResponse(
                    quest.getQuestId(),
                    quest.getTitle(),
                    quest.getContent(),
                    quest.getCategory(),
                    quest.getReward(),
                    quest.getReview(),
                    quest.getCompleteTime()
            );
        }

        return new ChildQuestItemResponse(
                quest.getQuestId(),
                quest.getTitle(),
                quest.getContent(),
                quest.getCategory(),
                quest.getReward(),
                null,
                null
        );
    }
}