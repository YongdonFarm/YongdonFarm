package site.yongdonfarm.external.ssafy.dto.request.deposit;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.request.SsafyHeaderRequest;

public record InquireDepositInfoListRequest(
        @JsonProperty("Header")
        SsafyHeaderRequest header
) {
}
