package site.yongdonfarm.demand_deposit.dto.request;

import jakarta.validation.constraints.NotNull;
import site.yongdonfarm.external.ssafy.enums.TransactionFilterType;
import site.yongdonfarm.external.ssafy.enums.TransactionSortType;

import java.time.LocalDate;

public record TransactionSearchRequest(

        @NotNull
        LocalDate dateFrom,

        @NotNull
        LocalDate dateTo,

        @NotNull
        TransactionFilterType type,

        @NotNull
        TransactionSortType sort
) {
}
