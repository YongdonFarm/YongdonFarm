package site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload;

public record InquireTransactionHistoryRec(
        String transactionUniqueNo,
        String transactionDate,
        String transactionTime,
        String transactionType,
        String transactionTypeName,
        String transactionAccountNo,
        String transactionBalance,
        String transactionAfterBalance,
        String transactionSummary,
        String transactionMemo
) {
}
