package site.yongdonfarm.external.ssafy.dto.response.demand_deposit;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.response.HasHeader;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload.DemandDepositAccountRec;
import site.yongdonfarm.external.ssafy.dto.response.SsafyHeaderResponse;

public record InquireDemandDepositAccountResponse(
        @JsonProperty("Header")
        SsafyHeaderResponse header,

        @JsonProperty("REC")
        DemandDepositAccountRec rec
) implements HasHeader {
}
