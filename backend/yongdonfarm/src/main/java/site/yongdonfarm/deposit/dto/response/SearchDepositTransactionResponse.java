package site.yongdonfarm.deposit.dto.response;

import java.util.List;

public record SearchDepositTransactionResponse(
        String accountNumber,
        List<DepositTransactionItemResponse> transactions
) {
}
