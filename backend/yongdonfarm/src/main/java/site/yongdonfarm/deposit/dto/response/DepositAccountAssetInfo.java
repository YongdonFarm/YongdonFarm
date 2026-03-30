package site.yongdonfarm.deposit.dto.response;

public record DepositAccountAssetInfo(
        String accountNumber,
        String accountName,
        Long balance,
        Integer interestRate
) {
}
