package site.yongdonfarm.parent.dto.response;

import java.time.LocalDate;

public record ChildDepositGranaryItemResponse(
        Long depositId,
        String accountName,
        Long depositBalance,
        Integer interestRate,
        LocalDate accountCreateDate,
        LocalDate accountExpiryDate,
        String rewardItem
) {
}
