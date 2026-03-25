package site.yongdonfarm.loan.dto.response;

public record CreateLoanResponse(
        Long loanId,
        String name,
        Long principalAmount,
        String signImageUrl,
        String status
) {
}
