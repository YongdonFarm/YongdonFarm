package site.yongdonfarm.quest.dto.response;

public record ChildQuestStatusUpdateResponse(
        Long childQuestId,
        String status
) {
}
