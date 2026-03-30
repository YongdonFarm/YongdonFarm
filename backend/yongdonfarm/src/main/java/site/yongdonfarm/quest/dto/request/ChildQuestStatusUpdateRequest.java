package site.yongdonfarm.quest.dto.request;

import jakarta.validation.constraints.NotBlank;

public record ChildQuestStatusUpdateRequest(
        @NotBlank
        String status
) {
}
