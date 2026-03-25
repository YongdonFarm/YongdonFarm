package site.yongdonfarm.parent.dto.request;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record UpdateLoanRateRequest(
        @NotNull(message = "대출 금리는 필수입니다.")
        @Min(value = 0, message = "대출 금리는 0 이상이어야 합니다.")
        @Max(value = 100, message = "대출 금리는 100 이하여야 합니다.")
        Integer loanRate
) {
}
