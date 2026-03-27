package site.yongdonfarm.quest.entity;

import lombok.Getter;
import lombok.RequiredArgsConstructor;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;

@Getter
@RequiredArgsConstructor
public enum QuestCategory {

    HOUSEHOLD("가사분담"),
    STUDY("학업및자기계발"),
    LIFE("가족및생활");

    private final String description;

    public static QuestCategory from(String value) {
        if (value == null || value.isBlank()) {
            throw new GlobalException(ErrorCode.INVALID_CATEGORY);
        }

        String normalized = value.replaceAll("\\s+", "");

        for (QuestCategory category : values()) {
            if (category.name().equalsIgnoreCase(value)
                    || category.getDescription().equals(normalized)) {
                return category;
            }
        }

        throw new GlobalException(ErrorCode.INVALID_CATEGORY);
    }
}
