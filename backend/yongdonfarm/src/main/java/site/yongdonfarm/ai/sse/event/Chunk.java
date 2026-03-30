package site.yongdonfarm.ai.sse.event;

public record Chunk(String content) implements AiChatSseEvent {
    @Override
    public SseEventType type() {
        return SseEventType.CHUNK;
    }

    public static Chunk of(String content) {
        return new Chunk(content);
    }
}
