package site.yongdonfarm.external.ssafy.dto.request.demand_deposit;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.request.SsafyHeaderRequest;

public record InquireDemandDepositAccountListRequest(
        @JsonProperty("Header")
        SsafyHeaderRequest header
) {
}
