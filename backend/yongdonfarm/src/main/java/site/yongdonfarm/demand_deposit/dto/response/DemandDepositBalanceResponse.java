package site.yongdonfarm.demand_deposit.dto.response;

public record DemandDepositBalanceResponse(
        String accountNumber,
        Long balance
) {
}
