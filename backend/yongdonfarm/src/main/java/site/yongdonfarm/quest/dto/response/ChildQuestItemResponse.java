package site.yongdonfarm.quest.dto.response;

public record ChildQuestItemResponse(
        Long questId,
        String title,
        String content,
        String category,
        Long reward
) {
}
