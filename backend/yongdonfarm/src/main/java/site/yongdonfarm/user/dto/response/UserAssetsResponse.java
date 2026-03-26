package site.yongdonfarm.user.dto.response;

import java.util.List;

public record UserAssetsResponse(
        List<DepositAssetItemResponse> deposits,
        List<SavingAssetItemResponse> savings,
        LoanAssetResponse loans
) {
}
