package site.yongdonfarm.demand_deposit.dto.request;


import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record TransferRequest(
        @NotBlank(message = "출금 계좌번호는 필수입니다.")
        String withdrawalAccountNumber,

        @NotBlank(message = "입금 계좌번호는 필수입니다.")
        String depositAccountNumber,

        @NotNull(message = "이체 금액은 필수입니다.")
        @Min(value = 1, message = "이체 금액은 1원 이상이어야 합니다.")
        Long amount,

        @NotBlank(message = "출금 계좌 통장 표시는 필수입니다.")
        String withdrawalMemo,

        @NotBlank(message = "입금 계좌 통장 표시는 필수입니다.")
        String depositMemo
) {
}