package site.yongdonfarm.parent.dto.response;

import java.util.List;

public record AllowanceSearchResponse(
        List<AllowancePaymentItemResponse> paymentList
) {
}
