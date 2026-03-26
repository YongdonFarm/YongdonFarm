package site.yongdonfarm.user.dto.response;

import java.time.LocalDate;

public record ActiveLoanAssetItemResponse(
        Long userLoanId,
        String name,
        LocalDate loanDate,
        Long remainingAmount
) {
}
