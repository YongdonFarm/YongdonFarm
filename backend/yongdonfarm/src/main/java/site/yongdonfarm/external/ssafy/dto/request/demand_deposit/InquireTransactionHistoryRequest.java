package site.yongdonfarm.external.ssafy.dto.request.demand_deposit;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.request.SsafyHeaderRequest;

public record InquireTransactionHistoryRequest(
        @JsonProperty("Header")
        SsafyHeaderRequest header,
        String accountNo,
        String transactionUniqueNo
) {
}
