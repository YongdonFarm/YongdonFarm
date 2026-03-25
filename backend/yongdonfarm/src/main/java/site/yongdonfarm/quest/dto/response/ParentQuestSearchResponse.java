package site.yongdonfarm.quest.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.math.BigDecimal;
import java.util.List;

public record ParentQuestSearchResponse(
        BigDecimal reviewScore,
        List<QuestItemResponse> quest,
        @JsonProperty("wait")
        List<PublishedQuestItemResponse> waitQuests,
        List<PublishedQuestItemResponse> active,
        List<RequestQuestItemResponse> request
) {
}
