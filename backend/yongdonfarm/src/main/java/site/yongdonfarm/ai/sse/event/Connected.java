package site.yongdonfarm.ai.sse.event;

public record Connected() implements AiChatSseEvent {

    @Override
    public SseEventType type() {
        return SseEventType.CONNECTED;
    }

    public String message() {
        return "SSE connected";
    }

    public static Connected of() {
        return new Connected();
    }
}
