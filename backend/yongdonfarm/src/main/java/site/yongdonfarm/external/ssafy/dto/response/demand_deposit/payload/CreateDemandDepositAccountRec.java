package site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload;

public record CreateDemandDepositAccountRec(
        String bankCode,
        String accountNo,
        CurrencyResponse currency
) {
}
