package site.yongdonfarm.external.ssafy.dto.response.saving;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.response.HasHeader;
import site.yongdonfarm.external.ssafy.dto.response.SsafyHeaderResponse;
import site.yongdonfarm.external.ssafy.dto.response.saving.payload.InquireSavingAccountRec;

public record InquireSavingAccountResponse(
        @JsonProperty("Header")
        SsafyHeaderResponse header,

        @JsonProperty("REC")
        InquireSavingAccountRec rec
) implements HasHeader {
}