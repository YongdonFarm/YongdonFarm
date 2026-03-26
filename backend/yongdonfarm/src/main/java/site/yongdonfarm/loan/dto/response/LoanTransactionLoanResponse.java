package site.yongdonfarm.loan.dto.response;

public record LoanTransactionLoanResponse(
        Long loanId,
        String name,
        Long remainingAmount,
        Long totalAmount
) {
}
