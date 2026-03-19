package site.yongdonfarm.external.ssafy.dto.response.demand_deposit;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.response.HasHeader;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload.DemandDepositAccountTypeRec;
import site.yongdonfarm.external.ssafy.dto.response.SsafyHeaderResponse;

import java.util.List;

public record InquireDemandDepositListResponse(
        @JsonProperty("Header")
        SsafyHeaderResponse header,

        @JsonProperty("REC")
        List<DemandDepositAccountTypeRec> rec
) implements HasHeader {
}
