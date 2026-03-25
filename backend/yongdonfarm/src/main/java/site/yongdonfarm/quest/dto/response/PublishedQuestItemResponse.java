package site.yongdonfarm.quest.dto.response;

public record PublishedQuestItemResponse(
        Long parentQuestId,
        String name,
        String content,
        Long reward
) {
}
