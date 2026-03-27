package site.yongdonfarm.quest.dto.response;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record ChildParentQuestItemResponse(
        Long childQuestId,
        String title,
        String content,
        String category,
        Long reward,
        Integer review,
        String completedTime
) {
}
