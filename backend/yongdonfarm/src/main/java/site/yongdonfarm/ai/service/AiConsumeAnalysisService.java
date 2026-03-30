package site.yongdonfarm.ai.service;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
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
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload.InquireTransactionHistoryRec;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AiConsumeAnalysisService {

    private final ChatClient chatClient;
    private final OpenAiPromptProperties openAiPromptProperties;
    private final AiChatCacheRepository aiChatCacheRepository;
    private final ObjectMapper objectMapper;

    public Flux<ServerSentEvent<AiChatSseEvent>> streamAnalyze(
            AuthenticatedUser auth,
            List<InquireTransactionHistoryRec> transactions
    ) {
        final Long userId = auth.userId();

        final Optional<AiChatCache> cached = aiChatCacheRepository.findTodayCache(userId);
        if (cached.isPresent()) {
            return Flux.just(
                    SseEventFactory.connected(),
                    SseEventFactory.cached(cached.get())
            );
        }

        final Optional<AiChatLockToken> lockToken = aiChatCacheRepository.tryAcquireTodayLock(userId);
        if (lockToken.isEmpty()) {
            return Flux.just(
                    SseEventFactory.connected(),
                    SseEventFactory.error(ErrorCode.AI_CALL_FAILED)
            );
        }

        final String transactionHistoryText = toJson(transactions);
        final String prompt = new AiPromptBuilder(openAiPromptProperties).build(transactionHistoryText);
        final StreamState state = new StreamState();

        final AiStreamSession session = new AiStreamSession(chatClient, state);
        final AiStreamFinalizer finalizer = new AiStreamFinalizer(aiChatCacheRepository);

        final Flux<ServerSentEvent<AiChatSseEvent>> safeFlux = session.stream(prompt)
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

    private String toJson(List<InquireTransactionHistoryRec> transactions) {
        try {
            return objectMapper.writeValueAsString(transactions);
        } catch (JsonProcessingException e) {
            throw new GlobalException(ErrorCode.AI_PROMPT_SERIALIZATION_FAILED);
        }
    }

    private Flux<ServerSentEvent<AiChatSseEvent>> handleStreamError(Throwable throwable) {
        if (throwable instanceof GlobalException exception) {
            return Flux.just(SseEventFactory.error(exception.getErrorCode()));
        }

        return Flux.just(SseEventFactory.error(ErrorCode.AI_CALL_FAILED));
    }
}
