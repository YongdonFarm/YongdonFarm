package site.yongdonfarm.user.policy;

import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.user.entity.Role;
import site.yongdonfarm.user.entity.User;

public final class UserRolePolicy {

    private UserRolePolicy() {
    }

    public static void validateRoleChange(User user, Role targetRole) {
        if (user.getRole() != Role.ROLE_GUEST) {
            throw new GlobalException(ErrorCode.INVALID_ROLE_CHANGE);
        }

        if (targetRole == Role.ROLE_GUEST) {
            throw new GlobalException(ErrorCode.INVALID_ROLE_SELECTION);
        }

        if (targetRole != Role.ROLE_CHILD && targetRole != Role.ROLE_PARENT) {
            throw new GlobalException(ErrorCode.INVALID_ROLE_SELECTION);
        }
    }
}
