package site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload;

public record DemandDepositAccountTypeRec(
        String accountTypeUniqueNo,
        String bankCode,
        String bankName,
        String accountTypeCode,
        String accountTypeName,
        String accountName,
        String accountDescription,
        String accountType
) {
}
