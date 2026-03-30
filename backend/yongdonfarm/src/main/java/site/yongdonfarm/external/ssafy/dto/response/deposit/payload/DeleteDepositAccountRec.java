package site.yongdonfarm.external.ssafy.dto.response.deposit.payload;

public record DeleteDepositAccountRec(
        String status,
        String bankCode,
        String bankName,
        String accountNo,
        String accountName,
        String depositBalance,
        String earlyTerminationInterest,
        String earlyTerminationBalance,
        String earlyTerminationDate
) {
}