package site.yongdonfarm.ai.service;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;
import site.yongdonfarm.ai.client.GmsClient;
import site.yongdonfarm.ai.client.TransactionClient;
import site.yongdonfarm.ai.client.TransactionClient.MockTransaction;
import site.yongdonfarm.ai.dto.request.GmsRequest;
import site.yongdonfarm.ai.dto.response.AiGenerateResponse;
import site.yongdonfarm.ai.dto.response.GmsResponse;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;


import java.util.List;

@Service
@RequiredArgsConstructor
public class AiGenerateService {
    private final TransactionClient transactionClient;
    private final GmsClient gmsClient;

    @Value("${gms.model}")
    private String model;

    @Value("${gms.prompt}")
    private String prompt;

    public AiGenerateResponse generate(){
        List<MockTransaction> transactions = transactionClient.getRecentTransactions();

        String transactionText = buildTransactionText(transactions);
        String userPrompt = prompt.formatted(transactionText);

        GmsRequest request = new GmsRequest(
                model,
                List.of(
                        new GmsRequest.Message("developer", "항상 한국어로만 답변하고, 반드시 정확히 3줄로만 출력한다. 추가 설명 금지."),
                        new GmsRequest.Message("user", userPrompt)
                )
        );

        GmsResponse response = gmsClient.requestCoachMessage(request);
        String coachMessage = extractCoachMessage(response);

        return new AiGenerateResponse(coachMessage);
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

    private String extractCoachMessage(GmsResponse response){
        if(response == null
                || response.choices() == null
                || response.choices().isEmpty()
                || response.choices().get(0).message() == null
                || response.choices().get(0).message().content() == null){
            throw new GlobalException(ErrorCode.GMS_OUTPUT_INVALID);
        }
        return response.choices().get(0).message().content();
    }

}
