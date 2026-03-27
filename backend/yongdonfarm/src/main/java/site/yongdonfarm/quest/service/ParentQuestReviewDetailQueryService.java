package site.yongdonfarm.quest.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.quest.dto.response.ParentReviewQuestDetailResponse;
import site.yongdonfarm.quest.dto.response.QuestImageResponse;
import site.yongdonfarm.quest.entity.ChildQuest;
import site.yongdonfarm.quest.entity.ChildQuestImage;
import site.yongdonfarm.quest.repository.ChildQuestImageRepository;
import site.yongdonfarm.quest.repository.ChildQuestRepository;

import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ParentQuestReviewDetailQueryService {

    private static final DateTimeFormatter COMPLETE_DATE_FORMATTER =
            DateTimeFormatter.ofPattern("yyyyMMdd");

    private final ChildQuestRepository childQuestRepository;
    private final ChildQuestImageRepository childQuestImageRepository;

    public ParentReviewQuestDetailResponse getDetail(Long parentId, Long childQuestId) {
        ChildQuest childQuest = childQuestRepository.findRequestQuestDetailById(childQuestId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_QUEST_NOT_FOUND));

        validateParentAccess(parentId, childQuest);

        List<QuestImageResponse> questImages = childQuestImageRepository
                .findAllByChildQuestIdOrderByIdAsc(childQuestId)
                .stream()
                .map(this::toImageResponse)
                .toList();

        return new ParentReviewQuestDetailResponse(
                childQuest.getTitle(),
                childQuest.getReward(),
                formatCompleteDate(childQuest),
                questImages
        );
    }

    private void validateParentAccess(Long parentId, ChildQuest childQuest) {
        Long questParentId = childQuest.getChild().getParent().getId();

        if (!questParentId.equals(parentId)) {
            throw new GlobalException(ErrorCode.ACCESS_DENIED);
        }
    }

    private QuestImageResponse toImageResponse(ChildQuestImage image) {
        return new QuestImageResponse(image.getImageUrl());
    }

    private String formatCompleteDate(ChildQuest childQuest) {
        if (childQuest.getCompleteTime() == null) {
            return null;
        }

        return childQuest.getCompleteTime().format(COMPLETE_DATE_FORMATTER);
    }
}
