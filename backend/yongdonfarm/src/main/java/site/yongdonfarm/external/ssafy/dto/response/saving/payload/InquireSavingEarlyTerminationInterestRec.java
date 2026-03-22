package site.yongdonfarm.external.ssafy.dto.response.saving.payload;

public record InquireSavingEarlyTerminationInterestRec(
        String bankCode,
        String bankName,
        String accountNo,
        String accountName,
        String interestRate,
        String accountCreateDate,
        String earlyTerminationDate,
        String totalBalance,
        String earlyTerminationInterest,
        String earlyTerminationBalance
) {
}