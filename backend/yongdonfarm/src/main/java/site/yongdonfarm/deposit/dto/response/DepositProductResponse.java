package site.yongdonfarm.deposit.dto.response;

public record DepositProductResponse(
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
