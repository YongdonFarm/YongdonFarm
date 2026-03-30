package site.yongdonfarm.quest.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.quest.dto.request.ChildParentQuestStatus;
import site.yongdonfarm.quest.dto.response.ChildParentQuestItemResponse;
import site.yongdonfarm.quest.dto.response.ChildParentQuestSearchResponse;
import site.yongdonfarm.quest.entity.ChildQuest;
import site.yongdonfarm.quest.entity.QuestStatus;
import site.yongdonfarm.quest.repository.ChildQuestRepository;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.reader.ChildReader;

import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ChildParentQuestQueryService {

    private static final DateTimeFormatter COMPLETED_TIME_FORMATTER =
            DateTimeFormatter.ofPattern("yyyy.MM.dd");

    private final ChildReader childReader;
    private final ChildQuestRepository childQuestRepository;

    public ChildParentQuestSearchResponse search(Long childId, String statusValue) {
        Child child = childReader.read(childId);

        ChildParentQuestStatus requestStatus = ChildParentQuestStatus.from(statusValue);
        QuestStatus questStatus = requestStatus.toQuestStatus();

        List<ChildQuest> childQuests = childQuestRepository.findByChildIdAndStatus(childId, questStatus);

        List<ChildParentQuestItemResponse> quests = childQuests.stream()
                .map(childQuest -> toResponse(childQuest, requestStatus))
                .toList();

        return new ChildParentQuestSearchResponse(
                child.getReviewScore(),
                quests
        );
    }

    private ChildParentQuestItemResponse toResponse(
            ChildQuest childQuest,
            ChildParentQuestStatus requestStatus
    ) {
        Integer review = isComplete(requestStatus) ? childQuest.getReview() : null;
        String completedTime = hasCompletedTime(requestStatus) ? formatCompletedTime(childQuest) : null;

        return new ChildParentQuestItemResponse(
                childQuest.getId(),
                childQuest.getTitle(),
                childQuest.getContent(),
                childQuest.getCategory().getDescription(),
                childQuest.getReward(),
                review,
                completedTime
        );
    }

    private boolean isComplete(ChildParentQuestStatus requestStatus) {
        return requestStatus == ChildParentQuestStatus.COMPLETE;
    }

    private boolean hasCompletedTime(ChildParentQuestStatus requestStatus) {
        return requestStatus == ChildParentQuestStatus.REQUEST
                || requestStatus == ChildParentQuestStatus.COMPLETE;
    }

    private String formatCompletedTime(ChildQuest childQuest) {
        if (childQuest.getCompleteTime() == null) {
            return null;
        }

        return childQuest.getCompleteTime().format(COMPLETED_TIME_FORMATTER);
    }
}
