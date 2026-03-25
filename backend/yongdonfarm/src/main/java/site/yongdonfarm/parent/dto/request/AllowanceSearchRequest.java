package site.yongdonfarm.parent.dto.request;

import jakarta.validation.constraints.NotNull;
import site.yongdonfarm.external.ssafy.enums.TransactionSortType;

import java.time.LocalDate;

public record AllowanceSearchRequest(
        @NotNull(message = "조회 시작일은 필수입니다.")
        LocalDate dateFrom,

        @NotNull(message = "조회 종료일은 필수입니다.")
        LocalDate dateTo,

        @NotNull(message = "정렬 기준은 필수입니다.")
        TransactionSortType sort
) {
}
