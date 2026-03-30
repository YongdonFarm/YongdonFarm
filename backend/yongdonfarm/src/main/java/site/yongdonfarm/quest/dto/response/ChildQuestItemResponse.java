package site.yongdonfarm.quest.dto.response;

public record ChildQuestItemResponse(
        Long childQuestId,
        String name,
        String content,
        Long reward
) {
}
