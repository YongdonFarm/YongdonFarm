package site.yongdonfarm.ai.sse.event;

import site.yongdonfarm.common.exception.ErrorCode;

public record ErrorEvent(String message) implements AiChatSseEvent {
    @Override
    public SseEventType type() {
        return SseEventType.ERROR;
    }

    public static ErrorEvent of() {
        return new ErrorEvent("AI 생성 중 오류 발생");
    }

    public static ErrorEvent of(ErrorCode errorCode) {
        return new ErrorEvent(errorCode.getMessage());
    }
}
