package site.yongdonfarm.credit.dto.response;

import java.util.List;

public record CreditHistoryListResponse(
        List<CreditHistoryResponse> histories,
        boolean hasNext,
        String nextCursorCreatedAt,
        Long nextCursorId
) {
}
