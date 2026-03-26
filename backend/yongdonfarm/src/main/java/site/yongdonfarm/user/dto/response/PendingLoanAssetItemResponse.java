package site.yongdonfarm.user.dto.response;

import java.time.LocalDate;

public record PendingLoanAssetItemResponse(
        Long userLoanId,
        String name,
        Long loanAmount,
        LocalDate requestedAt
) {
}
