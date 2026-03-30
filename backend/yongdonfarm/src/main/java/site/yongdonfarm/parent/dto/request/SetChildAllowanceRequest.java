package site.yongdonfarm.parent.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record SetChildAllowanceRequest(
        @NotNull(message = "용돈 금액은 필수입니다.")
        @Min(value = 0, message = "용돈 금액은 0원 이상이어야 합니다.")
        Long amount,

        @NotNull(message = "용돈 지급일은 필수입니다.")
        @Min(value = 1, message = "용돈 지급일은 1일 이상이어야 합니다.")
        Integer paymentDay
) {
}
