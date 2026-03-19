package site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload;

public record UpdateDemandDepositAccountTransferDetailRec(
        String transactionUniqueNo,
        String accountNo,
        String transactionDate,
        String transactionType,
        String transactionTypeName,
        String transactionAccountNo
) {
}
