package site.yongdonfarm.external.ssafy.dto.request.demand_deposit;

import com.fasterxml.jackson.annotation.JsonProperty;
import site.yongdonfarm.external.ssafy.dto.request.SsafyHeaderRequest;

public record UpdateDemandDepositAccountWithdrawalRequest(
        @JsonProperty("Header")
        SsafyHeaderRequest header,
        String accountNo,
        String transactionBalance,
        String transactionSummary
) {
}
