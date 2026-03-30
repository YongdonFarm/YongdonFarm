package site.yongdonfarm.external.ssafy.dto.response.saving.payload;

import java.util.List;

public record InquireSavingPaymentRec(
        String bankCode,
        String bankName,
        String accountNo,
        String accountName,
        String interestRate,
        String depositBalance,
        String totalBalance,
        String accountCreateDate,
        String accountExpiryDate,
        List<SavingPaymentInfo> paymentInfo
) {
}