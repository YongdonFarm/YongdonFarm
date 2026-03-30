package site.yongdonfarm.ai.repository.support;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;

public record AiChatLockKey(Long userId, LocalDate date) {

    private static final String PREFIX = "ai-chat:lock:";
    private static final DateTimeFormatter FORMATTER = DateTimeFormatter.BASIC_ISO_DATE;

    public String value() {
        return PREFIX + userId + ":" + date.format(FORMATTER);
    }

    public static AiChatLockKey today(Long userId) {
        return new AiChatLockKey(userId, LocalDate.now());
    }
}
