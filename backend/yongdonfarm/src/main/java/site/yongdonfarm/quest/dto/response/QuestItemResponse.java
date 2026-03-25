package site.yongdonfarm.quest.dto.response;

public record QuestItemResponse(
        Long questId,
        String name,
        String content,
        Long reward
) {
}
