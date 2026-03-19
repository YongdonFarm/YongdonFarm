package site.yongdonfarm.external.ssafy.dto.request;

import com.fasterxml.jackson.annotation.JsonInclude;

public record SsafyHeaderRequest(
        String apiName,
        String transmissionDate,
        String transmissionTime,
        String institutionCode,
        String fintechAppNo,
        String apiServiceCode,
        String institutionTransactionUniqueNo,
        String apiKey,
        @JsonInclude(JsonInclude.Include.NON_NULL)
        String userKey
) {
}
