package site.yongdonfarm.ai.sse.event;

public record Started() implements AiChatSseEvent {
    @Override
    public SseEventType type() {
        return SseEventType.STARTED;
    }

    public String message() {
        return "AI chat generation started";
    }

    public static Started of() {
        return new Started();
    }
}
