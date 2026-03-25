package site.yongdonfarm.quest.dto.response;

import java.util.List;

public record ParentQuestReviewResponse(
        String title,
        Long reward,
        String completeDate,
        List<QuestImageResponse> questImages
) {
}
