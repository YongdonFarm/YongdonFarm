package site.yongdonfarm.credit.dto.response;

import site.yongdonfarm.credit.entity.ChangeType;

public record CreditHistoryResponse(
        Long creditScoreId,
        String date,
        ChangeType changeType,
        Integer scoreDelta,
        String description,
        Integer beforeScore,
        Integer afterScore
) {
}
