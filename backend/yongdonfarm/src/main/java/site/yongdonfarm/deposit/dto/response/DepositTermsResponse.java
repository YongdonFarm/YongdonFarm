package site.yongdonfarm.deposit.dto.response;

public record DepositTermsResponse(
        String terms,
        String startDate,
        String signImageUrl
) {
}
