package site.yongdonfarm.quest.entity;

import lombok.Getter;
import lombok.RequiredArgsConstructor;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;

@Getter
@RequiredArgsConstructor
public enum QuestCategory {

    HOUSEHOLD("가사 분담"),
    STUDY("학업 및 자기계발"),
    LIFE("가족 및 생활");

    private final String description;

    public static QuestCategory from(String value) {
        try {
            return QuestCategory.valueOf(value.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new GlobalException(ErrorCode.INVALID_CATEGORY);
        }
    }
}
