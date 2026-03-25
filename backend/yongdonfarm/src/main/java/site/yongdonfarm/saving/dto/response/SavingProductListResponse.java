package site.yongdonfarm.saving.dto.response;

import java.util.List;

public record SavingProductListResponse(
        String totalCount,
        String currentCount,
        Boolean hasNext,
        List<SavingProductResponse> productList
) {
}
