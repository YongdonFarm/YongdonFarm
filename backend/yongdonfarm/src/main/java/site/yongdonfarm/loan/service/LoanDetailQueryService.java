package site.yongdonfarm.loan.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.demand_deposit.dto.DemandDepositInfo;
import site.yongdonfarm.demand_deposit.dto.response.DemandDepositBalanceResponse;
import site.yongdonfarm.demand_deposit.reader.DemandDepositBalanceReader;
import site.yongdonfarm.demand_deposit.reader.DemandDepositReader;
import site.yongdonfarm.loan.dto.response.LoanDetailResponse;
import site.yongdonfarm.loan.entity.ChildLoan;
import site.yongdonfarm.loan.repository.ChildLoanRepository;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;
import site.yongdonfarm.user.entity.User;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class LoanDetailQueryService {

    private final ChildLoanRepository childLoanRepository;
    private final DemandDepositReader demandDepositReader;
    private final DemandDepositBalanceReader demandDepositBalanceReader;

    public LoanDetailResponse getLoanDetail(AuthenticatedUser authenticatedUser, Long userLoanId) {
        ChildLoan childLoan = childLoanRepository.findDetailById(userLoanId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_LOAN_NOT_FOUND));

        validateAccess(authenticatedUser.userId(), childLoan);

        User child = childLoan.getChild();
        User parent = childLoan.getParent();

        DemandDepositInfo childAccount = demandDepositReader.read(child.getUserKey());
        DemandDepositInfo parentAccount = demandDepositReader.read(parent.getUserKey());

        DemandDepositBalanceResponse childBalance =
                demandDepositBalanceReader.read(child.getUserKey(), childAccount.accountNumber());

        return new LoanDetailResponse(
                childAccount.accountNumber(),
                parentAccount.accountNumber(),
                childBalance.balance(),
                childLoan.getRemainingAmount()
        );
    }

    private void validateAccess(Long loginUserId, ChildLoan childLoan) {
        boolean isParent = childLoan.getParent().getId().equals(loginUserId);
        boolean isChild = childLoan.getChild().getId().equals(loginUserId);

        if (!isParent && !isChild) {
            throw new GlobalException(ErrorCode.ACCESS_DENIED);
        }
    }
}
