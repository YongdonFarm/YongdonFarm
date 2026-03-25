package site.yongdonfarm.loan.dto.response;

public record UserLoanItem(
        Long userLoanId,
        String loanName,
        String joinedAt,
        Integer loanRate,
        Long principalAmount,
        Long remainingAmount
) {
}
