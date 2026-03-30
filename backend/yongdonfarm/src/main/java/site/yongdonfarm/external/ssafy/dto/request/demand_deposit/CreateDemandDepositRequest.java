package site.yongdonfarm.external.ssafy.dto.request.demand_deposit;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.request.SsafyHeaderRequest;

public record CreateDemandDepositRequest(
        @JsonProperty("Header")
        SsafyHeaderRequest header,
        String bankCode,
        String accountName,
        String accountDescription
) {
}
