package site.yongdonfarm.ai.client;

import java.util.List;
import org.springframework.stereotype.Component;

@Component
public class TransactionClient {

    public List<MockTransaction> getRecentTransactions() {
        return List.of(
                new MockTransaction(
                        "2026-03-16T09:12:31",
                        -4500L,
                        95500L,
                        "편의점 간식 구매"
                ),
                new MockTransaction(
                        "2026-03-17T18:42:10",
                        -12000L,
                        83500L,
                        "문구점 학용품 구매"
                ),
                new MockTransaction(
                        "2026-03-18T08:03:44",
                        30000L,
                        113500L,
                        "부모님 용돈 입금"
                ),
                new MockTransaction(
                        "2026-03-18T19:27:02",
                        -8000L,
                        105500L,
                        "카페 음료 결제"
                )
        );
    }

    public record MockTransaction(
            String tradeAt,
            Long amount,
            Long balance,
            String description
    ) {
    }
}
