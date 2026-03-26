package site.yongdonfarm.user.dto.response;

public record SavingAssetItemResponse(
        Long productId,
        String accountNumber,
        String name,
        Long balance,
        Integer interestRate,
        String reward
) {
}
