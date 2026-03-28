package site.yongdonfarm.deposit.dto.response;

public record DepositProductInfo(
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