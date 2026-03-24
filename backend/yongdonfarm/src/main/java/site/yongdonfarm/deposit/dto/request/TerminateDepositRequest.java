package site.yongdonfarm.deposit.dto.request;

import jakarta.validation.constraints.NotNull;

public record TerminateDepositRequest(
        @NotNull(message = "productId는 필수입니다.")
        Long productId
) {
}
