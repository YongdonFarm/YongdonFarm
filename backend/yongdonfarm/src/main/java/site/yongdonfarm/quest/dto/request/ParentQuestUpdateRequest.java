package site.yongdonfarm.quest.dto.request;

public record ParentQuestUpdateRequest(
        String title,
        String content,
        String category,
        Long reward
) {
}
