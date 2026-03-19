package site.yongdonfarm.external.ssafy.dto.request.demand_deposit;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.request.SsafyHeaderRequest;

public record UpdateDemandDepositAccountTransferRequest(
        @JsonProperty("Header")
        SsafyHeaderRequest header,
        String depositAccountNo,
        String depositTransactionSummary,
        String transactionBalance,
        String withdrawalAccountNo,
        String withdrawalTransactionSummary
) {
}
