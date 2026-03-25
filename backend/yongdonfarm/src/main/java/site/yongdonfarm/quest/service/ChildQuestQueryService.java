package site.yongdonfarm.quest.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.quest.dto.response.ChildQuestItemResponse;
import site.yongdonfarm.quest.dto.response.ChildQuestSearchResponse;
import site.yongdonfarm.quest.entity.ChildQuest;
import site.yongdonfarm.quest.entity.QuestStatus;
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

    public ChildQuestSearchResponse searchQuests(AuthenticatedUser user, String status) {
        Long childId = user.userId();

        Child child = childReader.read(childId);
        QuestStatus questStatus = parseStatus(status);

        List<ChildQuestItemResponse> quests =
                childQuestRepository.findQuestItemsByChildIdAndStatus(childId, questStatus);

        return new ChildQuestSearchResponse(
                child.getReviewScore(),
                quests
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
}