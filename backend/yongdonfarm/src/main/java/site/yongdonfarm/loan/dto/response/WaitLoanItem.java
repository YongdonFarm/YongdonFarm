package site.yongdonfarm.loan.dto.response;

public record WaitLoanItem(
        Long userLoanId,
        String loanName,
        Long principalAmount
) {
}
