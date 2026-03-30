package site.yongdonfarm.saving.dto.response;

public record SavingProductResponse(
        Long productId,
        String name,
        String content,
        Long minAmount,
        Long maxAmount,
        Integer period,
        Integer rate,
        Integer minCreditScore,
        Boolean available
) {
}
