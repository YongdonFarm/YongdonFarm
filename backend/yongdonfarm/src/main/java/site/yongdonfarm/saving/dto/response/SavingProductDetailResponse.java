package site.yongdonfarm.saving.dto.response;

public record SavingProductDetailResponse(
        Long productId,
        String name,
        String description,
        Integer rate,
        Integer period,
        Long minAmount,
        Long maxAmount,
        String savingFeat,
        Integer minCreditScore,
        String content,
        String interestMethodDescription,
        Integer increase
) {
}
