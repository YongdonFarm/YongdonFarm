package site.yongdonfarm.loan.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.loan.dto.response.ParentChildLoanResponse;
import site.yongdonfarm.loan.dto.response.UserLoanItem;
import site.yongdonfarm.loan.dto.response.WaitLoanItem;
import site.yongdonfarm.loan.repository.ChildLoanRepository;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.entity.Role;
import site.yongdonfarm.user.entity.User;
import site.yongdonfarm.user.repository.ChildRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class LoanQueryService {

    private final ChildRepository childRepository;
    private final ChildLoanRepository childLoanRepository;

    public ParentChildLoanResponse getChildLoans(AuthenticatedUser authenticatedUser, Long childId) {

        validateParentRole(authenticatedUser);

        Child child = childRepository.findById(childId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_NOT_FOUND));

        validateParentOwnership(authenticatedUser, child);

        List<UserLoanItem> userLoans = childLoanRepository.findUserLoansByChildId(childId);
        List<WaitLoanItem> waitLoans = childLoanRepository.findWaitLoansByChildId(childId);

        return new ParentChildLoanResponse(
                child.getLoanRate(),
                userLoans,
                waitLoans
        );
    }

    private void validateParentRole(AuthenticatedUser user) {
        if (user.role() != Role.ROLE_PARENT) {
            throw new GlobalException(ErrorCode.ACCESS_DENIED);
        }
    }

    private void validateParentOwnership(AuthenticatedUser user, Child child) {
        User parent = child.getParent();
        if (parent == null || !parent.getId().equals(user.userId())) {
            throw new GlobalException(ErrorCode.ACCESS_DENIED);
        }
    }
}
