package site.yongdonfarm.quest.dto.response;

public record ParentQuestTemplateResponse(
        Long parentQuestId,
        String name,
        String content,
        Long reward
) {
}
