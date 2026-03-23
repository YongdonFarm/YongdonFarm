package site.yongdonfarm.deposit.dto.response;

public record DepositProductDetailResponse(
        Long productId,
        String name,
        String description,
        Integer rate,
        Integer period,
        Long minAmount,
        Long maxAmount,
        String depositFeat,
        Integer minCreditScore,
        String content,
        String interestMethodDescription,
        Integer increase
) {
}
