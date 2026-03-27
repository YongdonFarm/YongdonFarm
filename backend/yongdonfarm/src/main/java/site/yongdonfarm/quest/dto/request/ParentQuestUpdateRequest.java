package site.yongdonfarm.quest.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record ParentQuestUpdateRequest(
        @NotBlank(message = "심부름 이름은 필수입니다.")
        String title,

        @NotBlank(message = "심부름 세부 설명은 필수입니다.")
        String content,

        @NotBlank(message = "심부름 카테고리는 필수입니다.")
        String category,

        @NotNull(message = "심부름 보상금은 필수입니다.")
        @Min(value = 0, message = "심부름 보상금은 0 이상이어야 합니다.")
        Long reward
) {
}
