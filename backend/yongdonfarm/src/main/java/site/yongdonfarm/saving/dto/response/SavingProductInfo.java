package site.yongdonfarm.saving.dto.response;

public record SavingProductInfo(
        Long productId,
        String name,
        String content,
        Integer minAmount,
        Integer maxAmount,
        Integer period,
        Integer rate,
        Integer minCreditScore,
        Boolean available
) {
}
