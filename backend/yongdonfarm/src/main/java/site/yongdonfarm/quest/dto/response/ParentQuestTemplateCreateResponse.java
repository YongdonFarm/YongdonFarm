package site.yongdonfarm.quest.dto.response;

import site.yongdonfarm.quest.entity.QuestCategory;

public record ParentQuestTemplateCreateResponse(
        Long parentQuestId,
        Long childId,
        Long questId,
        String name,
        String content,
        QuestCategory category,
        Long reward
) {
}
