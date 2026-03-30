package site.yongdonfarm.parent.dto.response;

import java.time.LocalDate;

public record ChildSavingGranaryItemResponse(
        Long savingId,
        String accountName,
        Long totalBalance,
        Integer interestRate,
        LocalDate accountCreateDate,
        LocalDate accountExpiryDate,
        String rewardItem
) {
}
