package site.yongdonfarm.security.oauth2;

import site.yongdonfarm.user.entity.Role;

public record AuthenticatedUser(
        Long userId,
        String userKey,
        Role role
) {
}
