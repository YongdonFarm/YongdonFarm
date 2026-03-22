package site.yongdonfarm.external.ssafy.dto.response.deposit;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.response.HasHeader;
import site.yongdonfarm.external.ssafy.dto.response.SsafyHeaderResponse;
import site.yongdonfarm.external.ssafy.dto.response.deposit.payload.InquireDepositProductsRec;

import java.util.List;

public record InquireDepositProductsResponse(
        @JsonProperty("Header")
        SsafyHeaderResponse header,

        @JsonProperty("REC")
        List<InquireDepositProductsRec> rec
) implements HasHeader {
}
