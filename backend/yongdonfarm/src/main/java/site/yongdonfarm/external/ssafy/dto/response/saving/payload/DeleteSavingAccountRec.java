package site.yongdonfarm.external.ssafy.dto.response.saving.payload;

public record DeleteSavingAccountRec(
        String status,
        String bankCode,
        String bankName,
        String accountNo,
        String accountName,
        String totalBalance,
        String earlyTerminationInterest,
        String earlyTerminationBalance,
        String earlyTerminationDate
) {
}