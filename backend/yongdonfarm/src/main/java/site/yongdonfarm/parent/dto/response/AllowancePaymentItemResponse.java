package site.yongdonfarm.parent.dto.response;

public record AllowancePaymentItemResponse(
        String transactionSummary,
        Long transactionBalance,
        String transactionDate,
        Long transactionAfterBalance
) {
}
