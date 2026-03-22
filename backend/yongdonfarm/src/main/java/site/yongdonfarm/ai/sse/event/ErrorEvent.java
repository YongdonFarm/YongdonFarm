package site.yongdonfarm.ai.sse.event;

public record ErrorEvent(String message) implements AiChatSseEvent {
    @Override
    public SseEventType type() {
        return SseEventType.ERROR;
    }

    public static ErrorEvent of() {
        return new ErrorEvent("AI 생성 중 오류 발생");
    }
}
