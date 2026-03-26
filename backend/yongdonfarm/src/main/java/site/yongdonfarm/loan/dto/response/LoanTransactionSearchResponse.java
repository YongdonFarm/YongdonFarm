package site.yongdonfarm.loan.dto.response;

import java.util.List;

public record LoanTransactionSearchResponse(
        LoanTransactionLoanResponse loan,
        List<LoanTransactionItemResponse> transactions
) {
}