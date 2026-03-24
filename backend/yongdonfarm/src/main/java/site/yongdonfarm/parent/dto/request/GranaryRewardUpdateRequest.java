package site.yongdonfarm.parent.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import site.yongdonfarm.parent.enums.GranaryType;

public record GranaryRewardUpdateRequest(
        @NotNull(message = "granaryType은 필수입니다.")
        GranaryType granaryType,
        @NotNull(message = "granaryId는 필수입니다.")
        Long granaryId,
        @NotBlank(message = "reward는 필수입니다.")
        String reward
) {
}
