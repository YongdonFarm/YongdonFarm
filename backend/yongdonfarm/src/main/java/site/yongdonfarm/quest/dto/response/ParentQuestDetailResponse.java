package site.yongdonfarm.quest.dto.response;

public record ParentQuestDetailResponse(
        String title,
        String category,
        String content,
        Long reward
) {
}
