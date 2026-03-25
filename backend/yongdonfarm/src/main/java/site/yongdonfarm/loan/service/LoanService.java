package site.yongdonfarm.loan.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.loan.dto.request.CreateLoanRequest;
import site.yongdonfarm.loan.dto.response.CreateLoanResponse;
import site.yongdonfarm.loan.entity.ChildLoan;
import site.yongdonfarm.loan.entity.ChildLoanStatusHistory;
import site.yongdonfarm.loan.repository.ChildLoanRepository;
import site.yongdonfarm.loan.repository.ChildLoanStatusHistoryRepository;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.entity.Role;
import site.yongdonfarm.user.entity.User;
import site.yongdonfarm.user.repository.ChildRepository;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class LoanService {

    private final ChildRepository childRepository;
    private final ChildLoanRepository childLoanRepository;
    private final ChildLoanStatusHistoryRepository childLoanStatusHistoryRepository;

    @Transactional
    public CreateLoanResponse createLoan(AuthenticatedUser authenticatedUser, CreateLoanRequest request) {
        validateChildRole(authenticatedUser);

        Child child = childRepository.findById(authenticatedUser.userId())
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_NOT_FOUND));

        User parent = child.getParent();
        if (parent == null) {
            throw new GlobalException(ErrorCode.PARENT_NOT_FOUND);
        }

        validateLoanRate(child);

        ChildLoan childLoan = ChildLoan.createChildLoan(
                parent,
                child.getChildUser(),
                request.name(),
                request.principalAmount(),
                child.getLoanRate(),
                request.signImageUrl()
        );

        ChildLoan savedChildLoan = childLoanRepository.save(childLoan);

        ChildLoanStatusHistory statusHistory = ChildLoanStatusHistory.createChildLoanStatusHistory(
                savedChildLoan.getId(),
                savedChildLoan.getStatus()
        );
        childLoanStatusHistoryRepository.save(statusHistory);

        return new CreateLoanResponse(
                savedChildLoan.getId(),
                savedChildLoan.getName(),
                savedChildLoan.getPrincipalAmount(),
                savedChildLoan.getSignImageUrl(),
                savedChildLoan.getStatus().name()
        );
    }

    private void validateChildRole(AuthenticatedUser authenticatedUser) {
        if (authenticatedUser.role() != Role.ROLE_CHILD) {
            throw new GlobalException(ErrorCode.ACCESS_DENIED);
        }
    }

    private void validateLoanRate(Child child) {
        if (child.getLoanRate() == null) {
            throw new GlobalException(ErrorCode.LOAN_RATE_NOT_SET);
        }
    }
}
