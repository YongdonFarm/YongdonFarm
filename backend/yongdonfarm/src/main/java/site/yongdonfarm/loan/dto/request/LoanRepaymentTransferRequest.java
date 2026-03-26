package site.yongdonfarm.loan.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public record LoanRepaymentTransferRequest(

        @NotBlank(message = "출금 계좌번호는 필수입니다.")
        String withdrawalAccountNumber,

        @NotBlank(message = "입금 계좌번호는 필수입니다.")
        String depositAccountNumber,

        @NotNull(message = "이체 금액은 필수입니다.")
        @Positive(message = "이체 금액은 0보다 커야 합니다.")
        Long amount
) {
}
