package site.yongdonfarm.demand_deposit.dto.response;

public record InquireAccountHolderNameResponse(
        String bankName,
        String accountNumber,
        String accountHolderName
) {
}
