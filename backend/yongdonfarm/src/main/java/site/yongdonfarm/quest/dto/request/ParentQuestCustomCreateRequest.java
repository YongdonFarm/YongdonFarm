package site.yongdonfarm.quest.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record ParentQuestCustomCreateRequest(
        @NotBlank
        String title,

        @NotBlank
        String category,

        @NotBlank
        String content,

        @NotNull
        @Positive
        Long reward
) {
}