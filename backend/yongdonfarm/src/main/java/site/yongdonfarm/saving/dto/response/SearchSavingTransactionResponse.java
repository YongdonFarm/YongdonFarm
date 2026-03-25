package site.yongdonfarm.saving.dto.response;

import java.util.List;

public record SearchSavingTransactionResponse(
        String accountNumber,
        List<SavingTransactionItemResponse> transactions
) {
}
