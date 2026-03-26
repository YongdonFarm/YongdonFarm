package site.yongdonfarm.user.dto.response;

import java.util.List;

public record LoanAssetResponse(
        List<ActiveLoanAssetItemResponse> active,
        List<PendingLoanAssetItemResponse> pending
) {
}
