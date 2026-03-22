package site.yongdonfarm.external.ssafy.dto.response.deposit.payload;

public record InquireDepositProductsRec(
        String accountTypeUniqueNo,
        String bankCode,
        String bankName,
        String accountTypeCode,
        String accountTypeName,
        String accountName,
        String accountDescription,
        String subscriptionPeriod,
        String minSubscriptionBalance,
        String maxSubscriptionBalance,
        String interestRate,
        String rateDescription
) {
}
