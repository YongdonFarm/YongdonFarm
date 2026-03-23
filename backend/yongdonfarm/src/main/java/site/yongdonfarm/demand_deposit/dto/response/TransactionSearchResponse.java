package site.yongdonfarm.demand_deposit.dto.response;

import java.util.List;

public record TransactionSearchResponse(

        String accountNumber,

        List<TransactionItemResponse> transactions
) {
}
