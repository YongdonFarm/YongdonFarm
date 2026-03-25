package site.yongdonfarm.quest.dto.response;

import java.math.BigDecimal;
import java.util.List;

public record ChildQuestSearchResponse(
        BigDecimal reviewScore,
        List<ChildQuestItemResponse> quests
) {
}
