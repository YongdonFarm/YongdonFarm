package site.yongdonfarm.external.ssafy.dto.response.deposit.payload;

public record InquireDepositInfoDetailRec(
        String bankCode,
        String bankName,
        String userName,
        String accountNo,
        String accountName,
        String accountDescription,
        String withdrawalBankCode,
        String withdrawalBankName,
        String withdrawalAccountNo,
        String subscriptionPeriod,
        String depositBalance,
        String interestRate,
        String accountCreateDate,
        String accountExpiryDate
) {
}
