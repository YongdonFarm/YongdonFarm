package site.yongdonfarm.security.dto.response;

import lombok.Builder;
import site.yongdonfarm.user.entity.Role;

@Builder
public record RefreshTokenValueResponse(
        Long userId,
        String userKey,
        Role role
) {
}
