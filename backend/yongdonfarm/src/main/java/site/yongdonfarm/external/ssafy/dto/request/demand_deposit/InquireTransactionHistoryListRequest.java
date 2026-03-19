package site.yongdonfarm.external.ssafy.dto.request.demand_deposit;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.request.SsafyHeaderRequest;

public record InquireTransactionHistoryListRequest(
        @JsonProperty("Header")
        SsafyHeaderRequest header,
        String accountNo,
        String startDate,
        String endDate,
        String transactionType,
        String orderByType
) {
}
