package site.yongdonfarm.external.ssafy.dto.response.demand_deposit;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.response.HasHeader;
import site.yongdonfarm.external.ssafy.dto.response.SsafyHeaderResponse;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload.UpdateDemandDepositAccountDepositRec;

public record UpdateDemandDepositAccountDepositResponse(
        @JsonProperty("Header")
        SsafyHeaderResponse header,
        @JsonProperty("REC")
        UpdateDemandDepositAccountDepositRec rec
) implements HasHeader {
}
