package site.yongdonfarm.external.ssafy.dto.response.deposit.payload;

public record CreateDepositAccountRec(
        String bankCode,
        String bankName,
        String accountNo,
        String accountName,
        String withdrawalBankCode,
        String withdrawalAccountNo,
        String subscriptionPeriod,
        String depositBalance,
        String interestRate,
        String accountCreateDate,
        String accountExpiryDate
) {
}
