package site.yongdonfarm.external.ssafy.dto.response.saving;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.response.HasHeader;
import site.yongdonfarm.external.ssafy.dto.response.SsafyHeaderResponse;
import site.yongdonfarm.external.ssafy.dto.response.saving.payload.CreateSavingAccountRec;

public record CreateSavingAccountResponse(
        @JsonProperty("Header")
        SsafyHeaderResponse header,

        @JsonProperty("REC")
        CreateSavingAccountRec rec
) implements HasHeader {
}