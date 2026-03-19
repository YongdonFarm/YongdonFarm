package site.yongdonfarm.external.ssafy.dto.response.demand_deposit;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.response.HasHeader;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload.InquireDemandDepositAccountHolderNameRec;
import site.yongdonfarm.external.ssafy.dto.response.SsafyHeaderResponse;

public record InquireDemandDepositAccountHolderNameResponse(
        @JsonProperty("Header")
        SsafyHeaderResponse header,

        @JsonProperty("REC")
        InquireDemandDepositAccountHolderNameRec rec
) implements HasHeader {
}
