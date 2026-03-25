package site.yongdonfarm.loan.dto.request;

import jakarta.validation.constraints.NotNull;

public record ApproveChildLoanRequest(
        @NotNull(message = "승인할 대출 ID는 필수입니다.")
        Long userLoanId
) {
}
