package site.yongdonfarm.ai.repository.support;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

public record AiChatCacheKey(Long userId, LocalDate date) {
    private static final String PREFIX = "ai-chat:";
    private static final DateTimeFormatter FORMATTER = DateTimeFormatter.BASIC_ISO_DATE;

    public String value() {
        return PREFIX + userId + ":" + date.format(FORMATTER);
    }

    public static AiChatCacheKey today(Long userId) {
        return new AiChatCacheKey(userId, LocalDate.now());
    }
}
