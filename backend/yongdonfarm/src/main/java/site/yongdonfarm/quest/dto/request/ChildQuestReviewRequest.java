package site.yongdonfarm.quest.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.List;

public record ChildQuestReviewRequest(
        @NotNull
        @Size(min = 1, max = 4, message = "이미지는 최소 1장, 최대 4장까지 등록 가능합니다.")
        List<@NotBlank String> imageUrls
) {
}
