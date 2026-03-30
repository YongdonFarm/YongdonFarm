package site.yongdonfarm.external.ssafy.dto.response.deposit.payload;

public record InquireDepositExpiryInterestRec(
        String bankCode,
        String bankName,
        String accountNo,
        String accountName,
        String interestRate,
        String accountCreateDate,
        String accountExpiryDate,
        String expiryBalance,
        String expiryInterest,
        String expiryTotalBalance
) {
}