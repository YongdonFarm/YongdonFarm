package site.yongdonfarm.ai.stream;

import lombok.RequiredArgsConstructor;
import org.springframework.http.codec.ServerSentEvent;
import reactor.core.publisher.Flux;
import site.yongdonfarm.ai.factory.SseEventFactory;
import site.yongdonfarm.ai.repository.AiChatCacheRepository;
import site.yongdonfarm.ai.sse.event.AiChatCache;
import site.yongdonfarm.ai.sse.event.AiChatSseEvent;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;

import java.time.LocalDateTime;

@RequiredArgsConstructor
public class AiStreamFinalizer {

    private final AiChatCacheRepository aiChatCacheRepository;

    public Flux<ServerSentEvent<AiChatSseEvent>> complete(Long userId, StreamState state) {
        if (!state.hasContent()) {
            throw new GlobalException(ErrorCode.AI_RESPONSE_EMPTY);
        }

        LocalDateTime now = LocalDateTime.now();
        state.markGeneratedAt(now);

        aiChatCacheRepository.save(
                userId,
                AiChatCache.of(state.fullContent(), now)
        );

        return Flux.just(
                SseEventFactory.completed(state.fullContent(), now)
        );
    }
}
