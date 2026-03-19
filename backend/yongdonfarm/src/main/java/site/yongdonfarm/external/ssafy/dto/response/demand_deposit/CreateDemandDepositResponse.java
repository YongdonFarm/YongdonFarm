package site.yongdonfarm.external.ssafy.dto.response.demand_deposit;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.response.HasHeader;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload.CreateDemandDepositRec;
import site.yongdonfarm.external.ssafy.dto.response.SsafyHeaderResponse;

public record CreateDemandDepositResponse(
        @JsonProperty("Header")
        SsafyHeaderResponse header,

        @JsonProperty("REC")
        CreateDemandDepositRec rec
) implements HasHeader {
}
