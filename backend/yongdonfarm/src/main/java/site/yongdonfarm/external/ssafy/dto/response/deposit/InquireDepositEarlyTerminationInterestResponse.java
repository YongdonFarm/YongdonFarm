package site.yongdonfarm.external.ssafy.dto.response.deposit;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.response.HasHeader;
import site.yongdonfarm.external.ssafy.dto.response.SsafyHeaderResponse;
import site.yongdonfarm.external.ssafy.dto.response.deposit.payload.InquireDepositEarlyTerminationInterestRec;

public record InquireDepositEarlyTerminationInterestResponse(
        @JsonProperty("Header")
        SsafyHeaderResponse header,

        @JsonProperty("REC")
        InquireDepositEarlyTerminationInterestRec rec
) implements HasHeader {
}