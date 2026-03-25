package site.yongdonfarm.saving.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

public record SearchSavingTransactionRequest(
        @NotNull(message = "dateFrom은 필수입니다.")
        LocalDate dateFrom,

        @NotNull(message = "dateTo는 필수입니다.")
        LocalDate dateTo,

        @NotBlank(message = "type은 필수입니다.")
        String type,

        @NotBlank(message = "sort는 필수입니다.")
        String sort
) {
}
