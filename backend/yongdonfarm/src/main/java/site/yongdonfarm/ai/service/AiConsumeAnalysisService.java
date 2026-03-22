package site.yongdonfarm.ai.service;

import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.http.codec.ServerSentEvent;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import site.yongdonfarm.ai.config.OpenAiPromptProperties;
import site.yongdonfarm.ai.sse.event.AiChatCache;
import site.yongdonfarm.ai.sse.event.AiChatSseEvent;
import site.yongdonfarm.ai.factory.SseEventFactory;
import site.yongdonfarm.ai.repository.AiChatCacheRepository;
import site.yongdonfarm.ai.repository.support.AiChatLockToken;
import site.yongdonfarm.ai.stream.AiPromptBuilder;
import site.yongdonfarm.ai.stream.AiStreamFinalizer;
import site.yongdonfarm.ai.stream.AiStreamSession;
import site.yongdonfarm.ai.stream.StreamState;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AiConsumeAnalysisService {

    private final ChatClient chatClient;
    private final OpenAiPromptProperties openAiPromptProperties;
    private final AiChatCacheRepository aiChatCacheRepository;

    public Flux<ServerSentEvent<AiChatSseEvent>> streamAnalyze(AuthenticatedUser auth, String transactionHistoryText) {
        Long userId = auth.userId();

        Optional<AiChatCache> cached = aiChatCacheRepository.findTodayCache(userId);
        if (cached.isPresent()) {
            return Flux.just(
                    SseEventFactory.connected(),
                    SseEventFactory.cached(cached.get())
            );
        }

        Optional<AiChatLockToken> lockToken = aiChatCacheRepository.tryAcquireTodayLock(userId);
        if (lockToken.isEmpty()) {
            return Flux.just(
                    SseEventFactory.connected(),
                    SseEventFactory.error(ErrorCode.AI_CALL_FAILED)
            );
        }

        String prompt = new AiPromptBuilder(openAiPromptProperties).build(transactionHistoryText);
        StreamState state = new StreamState();

        AiStreamSession session = new AiStreamSession(chatClient, state);
        AiStreamFinalizer finalizer = new AiStreamFinalizer(aiChatCacheRepository);

        Flux<ServerSentEvent<AiChatSseEvent>> safeFlux = session.stream(prompt)
                .concatWith(Flux.defer(() -> finalizer.complete(userId, state)))
                .onErrorResume(this::handleStreamError)
                .doFinally(signalType ->
                        aiChatCacheRepository.releaseTodayLock(userId, lockToken.get())
                );

        return Flux.concat(
                Flux.just(
                        SseEventFactory.connected(),
                        SseEventFactory.started()
                ),
                safeFlux
        );
    }

    private Flux<ServerSentEvent<AiChatSseEvent>> handleStreamError(Throwable throwable) {
        if (throwable instanceof GlobalException exception) {
            return Flux.just(SseEventFactory.error(exception.getErrorCode()));
        }

        return Flux.just(SseEventFactory.error(ErrorCode.AI_CALL_FAILED));
    }
}
