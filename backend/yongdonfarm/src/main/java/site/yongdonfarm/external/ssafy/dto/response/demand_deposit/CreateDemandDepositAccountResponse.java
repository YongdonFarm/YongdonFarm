package site.yongdonfarm.external.ssafy.dto.response.demand_deposit;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.response.HasHeader;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload.CreateDemandDepositAccountRec;
import site.yongdonfarm.external.ssafy.dto.response.SsafyHeaderResponse;

public record CreateDemandDepositAccountResponse(
        @JsonProperty("Header")
        SsafyHeaderResponse header,

        @JsonProperty("REC")
        CreateDemandDepositAccountRec rec
) implements HasHeader {
}
