package site.yongdonfarm.demand_deposit.dto.response;

import java.time.LocalDateTime;

public record TransactionItemResponse(

        Long transactionId,

        LocalDateTime tradeAt,

        Long amount,

        Long balance,

        String description
) {
}
