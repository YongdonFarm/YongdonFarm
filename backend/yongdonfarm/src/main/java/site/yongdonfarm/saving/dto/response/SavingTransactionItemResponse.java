package site.yongdonfarm.saving.dto.response;

import java.time.LocalDateTime;

public record SavingTransactionItemResponse(
        Long transactionId,
        LocalDateTime tradeAt,
        Long amount,
        Long balance,
        String description
) {
}
