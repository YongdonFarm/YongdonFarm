package site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload;

public record InquireDemandDepositAccountBalanceRec(
        String bankCode,
        String accountNo,
        String accountBalance,
        String accountCreatedDate,
        String accountExpiryDate,
        String lastTransactionDate,
        String currency
) {
}
