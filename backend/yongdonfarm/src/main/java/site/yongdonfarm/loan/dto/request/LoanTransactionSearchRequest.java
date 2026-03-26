package site.yongdonfarm.loan.dto.request;

import jakarta.validation.constraints.NotNull;
import site.yongdonfarm.external.ssafy.enums.TransactionFilterType;
import site.yongdonfarm.external.ssafy.enums.TransactionSortType;

import java.time.LocalDate;

public record LoanTransactionSearchRequest(
        @NotNull(message = "조회 시작일은 필수입니다.")
        LocalDate dateFrom,

        @NotNull(message = "조회 종료일은 필수입니다.")
        LocalDate dateTo,

        @NotNull(message = "거래 구분은 필수입니다.")
        TransactionFilterType type,

        @NotNull(message = "정렬 조건은 필수입니다.")
        TransactionSortType sort
) {
}
