package site.yongdonfarm.external.ssafy.dto.response.saving;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.response.HasHeader;
import site.yongdonfarm.external.ssafy.dto.response.SsafyHeaderResponse;
import site.yongdonfarm.external.ssafy.dto.response.saving.payload.InquireSavingEarlyTerminationInterestRec;

public record InquireSavingEarlyTerminationInterestResponse(
        @JsonProperty("Header")
        SsafyHeaderResponse header,

        @JsonProperty("REC")
        InquireSavingEarlyTerminationInterestRec rec
) implements HasHeader {
}