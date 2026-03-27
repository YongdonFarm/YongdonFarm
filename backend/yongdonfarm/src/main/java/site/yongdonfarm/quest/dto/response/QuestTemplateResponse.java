package site.yongdonfarm.quest.dto.response;

import java.util.List;

public record QuestTemplateResponse(
        List<QuestTemplateItem> questTemplates
) {
}
