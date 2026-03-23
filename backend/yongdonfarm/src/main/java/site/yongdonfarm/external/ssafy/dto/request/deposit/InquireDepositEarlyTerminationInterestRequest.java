package site.yongdonfarm.external.ssafy.dto.request.deposit;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.request.SsafyHeaderRequest;

public record InquireDepositEarlyTerminationInterestRequest(
        @JsonProperty("Header")
        SsafyHeaderRequest header,

        String accountNo
) {
}
