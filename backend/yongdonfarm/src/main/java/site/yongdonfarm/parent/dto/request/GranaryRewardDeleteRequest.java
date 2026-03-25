package site.yongdonfarm.parent.dto.request;

import jakarta.validation.constraints.NotNull;
import site.yongdonfarm.parent.enums.GranaryType;

public record GranaryRewardDeleteRequest(
        @NotNull(message = "granaryType는 필수입니다.")
        GranaryType granaryType,
        @NotNull(message = "granaryId는 필수입니다.")
        Long granaryId
) {
}
