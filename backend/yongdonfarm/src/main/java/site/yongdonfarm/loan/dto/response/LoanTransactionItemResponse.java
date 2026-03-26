package site.yongdonfarm.loan.dto.response;

import java.time.LocalDateTime;

public record LoanTransactionItemResponse(
        Long transactionId,
        LocalDateTime tradeAt,
        Long amount,
        Long balance,
        String description
) {
}
