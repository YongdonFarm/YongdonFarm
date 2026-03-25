package site.yongdonfarm.saving.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record CreateSavingRequest(
        @NotNull(message = "productId는 필수입니다.")
        Long productId,

        @NotNull(message = "initialAmount는 필수입니다.")
        @Min(value = 1, message = "initialAmount는 1원 이상이어야 합니다.")
        Integer initialAmount,

        @NotBlank(message = "signImageUrl은 필수입니다.")
        String signImageUrl
) {
}
