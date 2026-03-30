package site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload;

import java.util.List;

public record InquireTransactionHistoryListRec(
        String totalCount,
        List<InquireTransactionHistoryRec> list
) {
}
