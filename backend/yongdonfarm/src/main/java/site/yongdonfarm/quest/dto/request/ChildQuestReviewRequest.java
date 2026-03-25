package site.yongdonfarm.quest.dto.request;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.util.List;

public record ChildQuestReviewRequest(
        @NotNull(message = "심부름 ID는 필수입니다.")
        Long questId,

        @NotEmpty(message = "인증 사진은 최소 1개 이상 필요합니다.")
        @Size(min = 1, max = 4, message = "인증 사진은 최소 1개, 최대 4개까지 등록할 수 있습니다.")
        List<@NotNull(message = "이미지 URL은 필수입니다.") String> imageUrl
) {
}
