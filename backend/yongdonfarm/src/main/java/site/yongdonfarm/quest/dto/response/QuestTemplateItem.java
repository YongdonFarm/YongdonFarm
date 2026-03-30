package site.yongdonfarm.quest.dto.response;

import site.yongdonfarm.quest.entity.QuestCategory;

public record QuestTemplateItem(
        Long questId,
        String name,
        QuestCategory category,
        Long reward
) {
}
