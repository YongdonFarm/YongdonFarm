package site.yongdonfarm.ai.sse.event;

import java.time.LocalDateTime;

public record AiChatCache(
        String fullContent,
        LocalDateTime generatedAt
) {
    public static AiChatCache of(String fullContent, LocalDateTime generatedAt) {
        return new AiChatCache(fullContent, generatedAt);
    }
}
