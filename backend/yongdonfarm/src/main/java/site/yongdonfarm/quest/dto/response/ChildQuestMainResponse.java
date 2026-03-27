package site.yongdonfarm.quest.dto.response;

import java.math.BigDecimal;
import java.util.List;

public record ChildQuestMainResponse(
        BigDecimal childReviewScore,
        List<ChildQuestItemResponse> childRequestQuest,
        List<ParentQuestTemplateResponse> parentMakeQuestTemplate,
        List<ChildQuestItemResponse> childActiveQuest,
        List<ChildQuestItemResponse> childUnActiveQuest
) {
}
