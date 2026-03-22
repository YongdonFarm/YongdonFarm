package site.yongdonfarm.external.ssafy.dto.response.saving.payload;

public record SavingPaymentInfo(
        String depositInstallment,
        String paymentBalance,
        String paymentDate,
        String paymentTime,
        String status,
        String failureReason
) {
}