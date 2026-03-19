package site.yongdonfarm.user.dto.request;

import site.yongdonfarm.user.entity.Role;

public record UpdateUserRoleRequest(
        Role role
) {
}
