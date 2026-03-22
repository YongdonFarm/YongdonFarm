package site.yongdonfarm.external.ssafy.dto.response.deposit.payload;

public record InquireDepositPaymentRec(
        String paymentUniqueNo,
        String paymentDate,
        String paymentTime,
        String paymentBalance
) {
}