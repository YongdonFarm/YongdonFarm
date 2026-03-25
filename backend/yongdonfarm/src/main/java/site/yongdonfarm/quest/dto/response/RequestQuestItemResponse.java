package site.yongdonfarm.quest.dto.response;

import java.time.LocalDateTime;

public record RequestQuestItemResponse(
        Long parentQuestId,
        String name,
        String content,
        Long reward,
        LocalDateTime completeTime
) {
}
