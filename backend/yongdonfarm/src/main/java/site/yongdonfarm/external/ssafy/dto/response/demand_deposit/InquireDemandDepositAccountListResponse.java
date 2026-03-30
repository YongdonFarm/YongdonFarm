package site.yongdonfarm.external.ssafy.dto.response.demand_deposit;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.response.HasHeader;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload.DemandDepositAccountRec;
import site.yongdonfarm.external.ssafy.dto.response.SsafyHeaderResponse;

import java.util.List;

public record InquireDemandDepositAccountListResponse(
        @JsonProperty("Header")
        SsafyHeaderResponse header,

        @JsonProperty("REC")
        List<DemandDepositAccountRec> rec
) implements HasHeader {
}
