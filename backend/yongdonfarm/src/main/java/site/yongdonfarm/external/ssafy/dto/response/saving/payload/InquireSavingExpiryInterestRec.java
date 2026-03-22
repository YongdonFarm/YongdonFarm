package site.yongdonfarm.external.ssafy.dto.response.saving.payload;

public record InquireSavingExpiryInterestRec(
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