package site.yongdonfarm.ai.service;

import lombok.RequiredArgsConstructor;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;
import site.yongdonfarm.ai.client.GmsClient;
import site.yongdonfarm.ai.client.TransactionClient;
import site.yongdonfarm.ai.client.TransactionClient.MockTransaction;
import site.yongdonfarm.ai.dto.request.GmsRequest;
import site.yongdonfarm.ai.dto.response.AiGenerateResponse;
import site.yongdonfarm.ai.dto.response.GmsResponse;


import java.util.List;

@Service
@RequiredArgsConstructor
public class AiGenerateService {
    private final TransactionClient transactionClient;
    private final GmsClient gmsClient;

    public AiGenerateResponse generate(){
        List<MockTransaction> transactions = transactionClient.getRecentTransactions();
        String userPrompt = buildUserPrompt(transactions);

        GmsRequest request = new GmsRequest(
                "gpt-4o-mini",
                List.of(
                        new GmsRequest.Message("developer", "항상 한국어로만 답변하고, 반드시 정확히 3줄로만 출력한다. 추가 설명 금지."),
                        new GmsRequest.Message("user", userPrompt)
                )
        );

        GmsResponse response = gmsClient.requestCoachMessage(request);
        String coachMessage = extractCoachMessage(response);

        return new AiGenerateResponse(coachMessage);
    }
    private String buildUserPrompt(List<MockTransaction> transactions){
        StringBuilder sb = new StringBuilder();

        sb.append("다음은 최근 거래내역이다.\n");
        sb.append("이 데이터를 기반으로 소비 분석을 수행하라.\n\n");
        sb.append("[거래내역]\n");

        for(MockTransaction tx : transactions){
            sb.append("- ").append(tx.tradeAt()).append(" / ");
            sb.append(tx.amount()).append(" / ");
            sb.append(tx.description()).append("\n");
        }

        sb.append("\n[출력 조건]\n");
        sb.append("반드시 아래 형식을 지켜 정확히 3줄로만 출력한다.\n");
        sb.append("다른 설명 절대 금지.\n\n");

        sb.append("1줄: 오늘 소비에 대한 한줄 평가\n");
        sb.append("2줄: 평균 소비와 오늘 소비 총액\n");
        sb.append("3줄: 한줄 소비 가이드\n\n");

        sb.append("[출력 예시]\n");
        sb.append("오늘 소비가 평소보다 많아요.\n");
        sb.append("평균 소비: 15000원, 오늘 소비: 38000원\n");
        sb.append("내일은 소비를 조금 줄여보는 것이 좋아요.\n");

        return sb.toString();
    }

    private String extractCoachMessage(GmsResponse response){
        if(response == null
                || response.choices() == null
                || response.choices().isEmpty()
                || response.choices().get(0).message() == null
                || response.choices().get(0).message().content() == null){
            throw new IllegalStateException("GMS 응답에서 코치 메시지를 추출할 수 없습니다.");
        }
        return response.choices().get(0).message().content();
    }

}
