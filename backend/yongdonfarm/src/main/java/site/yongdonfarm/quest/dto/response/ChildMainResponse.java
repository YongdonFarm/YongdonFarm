package site.yongdonfarm.quest.dto.response;

import java.math.BigDecimal;
import java.util.List;

public record ChildMainResponse(
        BigDecimal childReviewScore,
        List<ChildQuestItemResponse> childRequestQuest,
        List<ParentQuestTemplateResponse> parentMakeQuestTemplete,
        List<ChildQuestItemResponse> childActiveQuest,
        List<ChildQuestItemResponse> childUnActiveQuest
) {
}
