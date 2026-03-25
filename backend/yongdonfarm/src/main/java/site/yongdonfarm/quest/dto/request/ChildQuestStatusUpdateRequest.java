package site.yongdonfarm.quest.dto.request;

import jakarta.validation.constraints.NotBlank;

public record ChildQuestStatusUpdateRequest(
        @NotBlank(message = "심부름 상태는 필수입니다.")
        String status
) {
}
