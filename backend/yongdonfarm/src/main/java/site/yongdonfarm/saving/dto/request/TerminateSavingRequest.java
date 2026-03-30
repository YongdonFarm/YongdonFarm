package site.yongdonfarm.saving.dto.request;

import jakarta.validation.constraints.NotNull;

public record TerminateSavingRequest(
        @NotNull(message = "productId는 필수입니다.")
        Long productId
) {
}
