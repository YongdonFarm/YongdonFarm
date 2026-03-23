package site.yongdonfarm.ai.sse.event;

import java.time.LocalDateTime;

public record Completed(String fullContent, String generatedAt) implements AiChatSseEvent {
    @Override
    public SseEventType type() {
        return SseEventType.COMPLETED;
    }

    public static Completed of(String fullContent, LocalDateTime generatedAt) {
        return new Completed(fullContent, generatedAt.toString());
    }
}
