package site.yongdonfarm.external.ssafy.dto.request.saving;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.request.SsafyHeaderRequest;

public record CreateSavingAccountRequest(
        @JsonProperty("Header")
        SsafyHeaderRequest header,

        String accountTypeUniqueNo,
        String depositBalance,
        String withdrawalAccountNo
) {
}