package site.yongdonfarm.external.ssafy.dto.request.saving;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.request.SsafyHeaderRequest;

public record CreateSavingProductRequest(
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