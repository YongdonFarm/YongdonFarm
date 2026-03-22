package site.yongdonfarm.external.ssafy.dto.request.saving;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.request.SsafyHeaderRequest;

public record InquireSavingAccountListRequest(
        @JsonProperty("Header")
        SsafyHeaderRequest header
) {
}