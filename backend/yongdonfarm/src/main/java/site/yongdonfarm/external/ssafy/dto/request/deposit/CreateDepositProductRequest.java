package site.yongdonfarm.external.ssafy.dto.request.deposit;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.request.SsafyHeaderRequest;

public record CreateDepositProductRequest(
        @JsonProperty("Header")
        SsafyHeaderRequest header,

        String bankCode,
        String accountName,
        String accountDescription,
        String subscriptionPeriod,
        String minSubscriptionBalance,
        String maxSubscriptionBalance,
        String interestRate,
        String rateDescription
) {
}
