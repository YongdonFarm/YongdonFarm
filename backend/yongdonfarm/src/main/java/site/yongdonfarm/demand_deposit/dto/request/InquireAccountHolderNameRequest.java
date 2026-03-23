package site.yongdonfarm.demand_deposit.dto.request;

import jakarta.validation.constraints.NotBlank;

public record InquireAccountHolderNameRequest(
        @NotBlank(message = "계좌번호는 필수입니다.")
        String accountNumber
) {
}
