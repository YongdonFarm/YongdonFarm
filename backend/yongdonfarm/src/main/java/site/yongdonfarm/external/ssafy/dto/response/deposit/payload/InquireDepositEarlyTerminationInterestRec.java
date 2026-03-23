package site.yongdonfarm.external.ssafy.dto.response.deposit.payload;

public record InquireDepositEarlyTerminationInterestRec(
        String bankCode,
        String bankName,
        String accountNo,
        String accountName,
        String interestRate,
        String accountCreateDate,
        String earlyTerminationDate,
        String depositBalance,
        String earlyTerminationInterest,
        String earlyTerminationBalance
) {
}