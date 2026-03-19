package site.yongdonfarm.user.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record ConnectParentByEmailRequest(
        @NotBlank
        @Email
        String email
) {
}
