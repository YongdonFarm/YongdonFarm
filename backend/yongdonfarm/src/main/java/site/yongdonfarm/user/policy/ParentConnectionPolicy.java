package site.yongdonfarm.user.policy;

import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.entity.Role;
import site.yongdonfarm.user.entity.User;

public final class ParentConnectionPolicy {

    private ParentConnectionPolicy() {
    }

    public static void validate(User childUser, User parentUser, Child child) {
        if (childUser.getRole() != Role.ROLE_CHILD) {
            throw new GlobalException(ErrorCode.INVALID_CHILD_USER);
        }

        if (parentUser.getRole() != Role.ROLE_PARENT) {
            throw new GlobalException(ErrorCode.INVALID_PARENT_EMAIL);
        }

        if (childUser.getId().equals(parentUser.getId())) {
            throw new GlobalException(ErrorCode.SELF_PARENT_CONNECT_NOT_ALLOWED);
        }

        if (child.getParent() != null) {
            throw new GlobalException(ErrorCode.PARENT_ALREADY_CONNECTED);
        }
    }
}
