package site.yongdonfarm.quest.dto.response;

import java.math.BigDecimal;
import java.util.List;

public record ChildParentQuestSearchResponse(
        BigDecimal reviewScore,
        List<ChildParentQuestItemResponse> quests
) {
}
