package site.yongdonfarm.ai.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;
import site.yongdonfarm.ai.client.GmsClient;
import site.yongdonfarm.ai.client.TransactionClient;
import site.yongdonfarm.ai.client.TransactionClient.MockTransaction;
import site.yongdonfarm.ai.dto.request.GmsRequest;
import site.yongdonfarm.ai.dto.response.GmsStreamChunk;
import site.yongdonfarm.ai.dto.response.GmsStreamResponse;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;


import java.time.Duration;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AiGenerateService {
    private final TransactionClient transactionClient;
    private final GmsClient gmsClient;
    private final ObjectMapper objectMapper;

    private final StringRedisTemplate stringRedisTemplate;

    @Value("${gms.model}")
    private String model;

    @Value("${gms.prompt}")
    private String prompt;

    public Flux<GmsStreamResponse> generateStream(){
        List<MockTransaction> transactions = transactionClient.getRecentTransactions();

        String transactionText = buildTransactionText(transactions);
        String userPrompt = prompt.formatted(transactionText);

        GmsRequest request = new GmsRequest(
                model,
                List.of(
                        new GmsRequest.Message("developer", "항상 한국어로만 답변하고, 반드시 정확히 3줄로만 출력한다. 추가 설명 금지."),
                        new GmsRequest.Message("user", userPrompt)
                ),
                true
        );

        StringBuilder fullMessage = new StringBuilder();

        return gmsClient.requestCoachMessageStream(request)
                .filter(line -> line != null && !line.isBlank() && !"[DONE]".equals(line))
                .map(this::toChunk)
                .mapNotNull(chunk -> {
                    String content = extractDelta(chunk);
                    if (content == null) {
                        return null;
                    }

                    fullMessage.append(content);
                    return GmsStreamResponse.delta(content);
                })
                .concatWith(Flux.defer(() -> {
                    String finalMessage = fullMessage.toString();

                    saveCoachMessage(finalMessage);

                    return Flux.just(GmsStreamResponse.done());
                }));
    }

    private void saveCoachMessage(String message) {
        if (message == null || message.isBlank()) {
            return;
        }

        String key = "coach:message";
        stringRedisTemplate.opsForValue().set(key, message, Duration.ofDays(1));
    }

    private String buildTransactionText(List<MockTransaction> transactions){
        StringBuilder sb = new StringBuilder();
        for(MockTransaction tx : transactions){
            sb.append("- ")
                    .append(tx.tradeAt()).append(" / ")
                    .append(tx.amount()).append(" / ")
                    .append(tx.description())
                    .append("\n");
        }
        return sb.toString();
    }

    private GmsStreamChunk toChunk(String json) {
        try {
            return objectMapper.readValue(json, GmsStreamChunk.class);
        } catch (Exception e) {
            throw new GlobalException(ErrorCode.GMS_OUTPUT_INVALID);
        }
    }

    private String extractDelta(GmsStreamChunk chunk) {
        if (chunk == null || chunk.choices() == null || chunk.choices().isEmpty()) {
            throw new GlobalException(ErrorCode.GMS_OUTPUT_INVALID);
        }
        GmsStreamChunk.Choice choice = chunk.choices().get(0);
        if (choice.delta() == null) {
            return null;
        }
        return choice.delta().content();
    }


}
