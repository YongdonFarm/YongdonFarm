package site.yongdonfarm.ai.factory;

import lombok.AccessLevel;
import lombok.NoArgsConstructor;
import org.springframework.http.codec.ServerSentEvent;
import site.yongdonfarm.ai.sse.event.*;
import site.yongdonfarm.common.exception.ErrorCode;

import java.time.LocalDateTime;

@NoArgsConstructor(access = AccessLevel.PRIVATE)
public class SseEventFactory {

    public static ServerSentEvent<AiChatSseEvent> connected() {
        return build(Connected.of());
    }

    public static ServerSentEvent<AiChatSseEvent> cached(AiChatCache cache) {
        return build(Cached.from(cache));
    }

    public static ServerSentEvent<AiChatSseEvent> started() {
        return build(Started.of());
    }

    public static ServerSentEvent<AiChatSseEvent> chunk(String content) {
        return build(Chunk.of(content));
    }

    public static ServerSentEvent<AiChatSseEvent> completed(String fullContent, LocalDateTime generatedAt) {
        return build(Completed.of(fullContent, generatedAt));
    }

    public static ServerSentEvent<AiChatSseEvent> error() {
        return build(ErrorEvent.of());
    }

    public static ServerSentEvent<AiChatSseEvent> error(ErrorCode errorCode) {
        return build(ErrorEvent.of(errorCode));
    }

    private static ServerSentEvent<AiChatSseEvent> build(AiChatSseEvent event) {
        return ServerSentEvent.<AiChatSseEvent>builder()
                .event(event.type().value())
                .data(event)
                .build();
    }
}
