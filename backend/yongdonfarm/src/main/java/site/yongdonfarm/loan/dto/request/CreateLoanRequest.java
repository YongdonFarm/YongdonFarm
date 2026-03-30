package site.yongdonfarm.loan.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record CreateLoanRequest(
        @NotBlank(message = "대출 이름은 필수입니다.")
        String name,

        @NotNull(message = "대출금은 필수입니다.")
        @Min(value = 1, message = "대출금은 0보다 커야 합니다.")
        Long principalAmount,

        @NotBlank(message = "대출 사인 이미지 URL은 필수입니다.")
        String signImageUrl
) {
}
