package site.yongdonfarm.deposit.dto.response;

import java.util.List;

public record DepositProductListResponse(
        String totalCount,
        String currentCount,
        Boolean hasNext,
        String nextCursor,
        List<DepositProductResponse> productList
) {
}
