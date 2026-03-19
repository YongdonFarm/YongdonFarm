package site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload;

public record InquireDemandDepositAccountHolderNameRec(
        String bankCode,
        String bankName,
        String accountNo,
        String userName,
        String currency
) {
}
