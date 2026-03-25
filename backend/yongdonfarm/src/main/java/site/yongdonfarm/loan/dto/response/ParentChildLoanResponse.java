package site.yongdonfarm.loan.dto.response;

import java.util.List;

public record ParentChildLoanResponse(
        Integer loanRate,
        List<UserLoanItem> userLoan,
        List<WaitLoanItem> waitLoan
) {
}
