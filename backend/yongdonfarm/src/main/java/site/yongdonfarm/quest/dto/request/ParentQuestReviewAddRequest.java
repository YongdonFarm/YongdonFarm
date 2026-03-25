package site.yongdonfarm.quest.dto.request;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

public record ParentQuestReviewAddRequest(
        @NotNull(message = "리뷰 값은 필수입니다.")
        @Min(value = 0, message = "리뷰 값은 0 이상이어야 합니다.")
        @Max(value = 5, message = "리뷰 값은 5 이하여야 합니다.")
        Integer review
) {
}
