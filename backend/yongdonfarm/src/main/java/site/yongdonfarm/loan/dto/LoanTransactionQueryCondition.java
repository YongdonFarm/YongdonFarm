package site.yongdonfarm.loan.dto;

import site.yongdonfarm.external.ssafy.enums.TransactionSortType;

import java.time.LocalDateTime;

public record LoanTransactionQueryCondition(
        Long childLoanId,
        LocalDateTime start,
        LocalDateTime end,
        LoanTransactionAmountType amountType,
        TransactionSortType sort
) {
}
