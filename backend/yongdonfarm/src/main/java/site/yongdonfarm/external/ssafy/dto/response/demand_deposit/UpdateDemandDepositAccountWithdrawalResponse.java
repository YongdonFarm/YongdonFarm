package site.yongdonfarm.external.ssafy.dto.response.demand_deposit;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.response.HasHeader;
import site.yongdonfarm.external.ssafy.dto.response.SsafyHeaderResponse;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload.UpdateDemandDepositAccountWithdrawalRec;

public record UpdateDemandDepositAccountWithdrawalResponse(
        @JsonProperty("Header")
        SsafyHeaderResponse header,

        @JsonProperty("REC")
        UpdateDemandDepositAccountWithdrawalRec rec
) implements HasHeader {
}
