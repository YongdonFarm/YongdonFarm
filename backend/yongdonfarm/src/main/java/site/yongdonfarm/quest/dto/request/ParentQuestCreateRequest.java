package site.yongdonfarm.quest.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record ParentQuestCreateRequest(
        @NotBlank(message = "심부름 제목은 필수입니다.")
        String title,

        @NotBlank(message = "심부름 카테고리는 필수입니다.")
        String category,

        @NotBlank(message = "심부름 내용은 필수입니다.")
        String content,

        @NotNull(message = "심부름 보상금은 필수입니다.")
        @Min(value = 0, message = "심부름 보상금은 0원 이상이어야 합니다.")
        Long reward
) {
}
