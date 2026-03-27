package site.yongdonfarm.quest.dto.request;

import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.quest.entity.QuestStatus;

public enum ChildParentQuestStatus {

    WAIT(QuestStatus.UNACTIVE),
    ACTIVE(QuestStatus.ACTIVE),
    REQUEST(QuestStatus.REQUEST),
    COMPLETE(QuestStatus.COMPLETE);

    private final QuestStatus questStatus;

    ChildParentQuestStatus(QuestStatus questStatus) {
        this.questStatus = questStatus;
    }

    public QuestStatus toQuestStatus() {
        return questStatus;
    }

    public static ChildParentQuestStatus from(String value) {
        try {
            return ChildParentQuestStatus.valueOf(value.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new GlobalException(ErrorCode.INVALID_QUEST_STATUS);
        }
    }
}
