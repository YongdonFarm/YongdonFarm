package site.yongdonfarm.parent.dto.response;

import java.util.List;

public record ChildGranaryResponse(
        List<ChildDepositGranaryItemResponse> childDeposit,
        List<ChildSavingGranaryItemResponse> childSaving
) {
}
