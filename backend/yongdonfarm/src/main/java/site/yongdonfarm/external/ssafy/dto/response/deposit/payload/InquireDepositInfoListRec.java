package site.yongdonfarm.external.ssafy.dto.response.deposit.payload;

import java.util.List;

public record InquireDepositInfoListRec(
        String totalCount,
        List<DepositInfo> list
) {
}
