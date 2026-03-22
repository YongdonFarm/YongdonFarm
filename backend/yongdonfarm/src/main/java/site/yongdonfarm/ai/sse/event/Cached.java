package site.yongdonfarm.ai.sse.event;

public record Cached(String fullContent, String generatedAt) implements AiChatSseEvent {
    @Override
    public SseEventType type() {
        return SseEventType.CACHED;
    }

    public static Cached from(AiChatCache cache) {
        return new Cached(
                cache.fullContent(),
                cache.generatedAt().toString()
        );
    }
}
