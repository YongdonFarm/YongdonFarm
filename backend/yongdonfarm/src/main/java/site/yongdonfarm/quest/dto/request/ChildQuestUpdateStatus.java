package site.yongdonfarm.quest.dto.request;

import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.quest.entity.QuestStatus;

public enum ChildQuestUpdateStatus {

    WAIT(QuestStatus.UNACTIVE),
    ACTIVE(QuestStatus.ACTIVE);

    private final QuestStatus questStatus;

    ChildQuestUpdateStatus(QuestStatus questStatus) {
        this.questStatus = questStatus;
    }

    public QuestStatus toQuestStatus() {
        return questStatus;
    }

    public static ChildQuestUpdateStatus from(String value) {
        try {
            return ChildQuestUpdateStatus.valueOf(value.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new GlobalException(ErrorCode.INVALID_QUEST_STATUS);
        }
    }
}
