package site.yongdonfarm.external.ssafy.dto.response.saving.payload;

public record CreateSavingAccountRec(
        String bankCode,
        String bankName,
        String accountNo,
        String withdrawalBankCode,
        String withdrawalAccountNo,
        String accountName,
        String interestRate,
        String subscriptionPeriod,
        String depositBalance,
        String accountCreateDate,
        String accountExpiryDate
) {
}