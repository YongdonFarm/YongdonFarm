package site.yongdonfarm.deposit.dto.response;

import java.time.LocalDateTime;

public record DepositTransactionItemResponse(
        Long transactionId,
        LocalDateTime tradeAt,
        Long amount,
        Long balance,
        String description
) {
}
