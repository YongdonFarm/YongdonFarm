package site.yongdonfarm.loan.dto.response;

public record LoanDetailResponse(
        String withdrawalAccountNumber,
        String depositAccountNumber,
        Long balance,
        Long loanBalance
) {
}
