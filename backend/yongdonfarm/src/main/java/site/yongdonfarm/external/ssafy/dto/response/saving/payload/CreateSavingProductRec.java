package site.yongdonfarm.external.ssafy.dto.response.saving.payload;

public record CreateSavingProductRec(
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