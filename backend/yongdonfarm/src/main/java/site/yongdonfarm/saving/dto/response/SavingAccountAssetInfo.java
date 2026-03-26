package site.yongdonfarm.saving.dto.response;

public record SavingAccountAssetInfo(
        String accountNumber,
        String accountName,
        Long balance,
        Integer interestRate
) {
}
