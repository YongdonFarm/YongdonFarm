package site.yongdonfarm.quest.dto.response;

import com.fasterxml.jackson.annotation.JsonInclude;

import java.time.LocalDateTime;

public record ChildQuestItemResponse(
        Long questId,
        String title,
        String content,
        String category,
        Long reward,
        @JsonInclude(JsonInclude.Include.NON_NULL)
        Integer review,
        @JsonInclude(JsonInclude.Include.NON_NULL)
        LocalDateTime completedTime
) {
}
