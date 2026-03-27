package site.yongdonfarm.quest.dto.response;

import java.util.List;

public record ParentReviewQuestDetailResponse(
        String title,
        Long reward,
        String completeDate,
        List<QuestImageResponse> questImages
) {
}