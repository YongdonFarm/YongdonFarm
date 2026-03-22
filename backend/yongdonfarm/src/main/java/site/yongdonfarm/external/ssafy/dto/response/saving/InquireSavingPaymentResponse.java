package site.yongdonfarm.external.ssafy.dto.response.saving;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.response.HasHeader;
import site.yongdonfarm.external.ssafy.dto.response.SsafyHeaderResponse;
import site.yongdonfarm.external.ssafy.dto.response.saving.payload.InquireSavingPaymentRec;

import java.util.List;

public record InquireSavingPaymentResponse(
        @JsonProperty("Header")
        SsafyHeaderResponse header,

        @JsonProperty("REC")
        List<InquireSavingPaymentRec> rec
) implements HasHeader {
}