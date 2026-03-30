package site.yongdonfarm.loan.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.ai.repository.AiChatCacheRepository;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.credit.component.CreditScoreAppender;
import site.yongdonfarm.credit.entity.EventType;
import site.yongdonfarm.demand_deposit.constant.MoneyTransferType;
import site.yongdonfarm.demand_deposit.dto.DemandDepositInfo;
import site.yongdonfarm.demand_deposit.reader.DemandDepositAccountOwnershipReader;
import site.yongdonfarm.demand_deposit.reader.DemandDepositReader;
import site.yongdonfarm.external.ssafy.client.SsafyDemandDepositClient;
import site.yongdonfarm.external.ssafy.dto.request.demand_deposit.UpdateDemandDepositAccountTransferRequest;
import site.yongdonfarm.external.ssafy.factory.SsafyDemandDepositRequestFactory;
import site.yongdonfarm.loan.dto.request.ApproveChildLoanRequest;
import site.yongdonfarm.loan.entity.ChildLoan;
import site.yongdonfarm.loan.entity.ChildLoanList;
import site.yongdonfarm.loan.entity.ChildLoanStatusHistory;
import site.yongdonfarm.loan.entity.LoanStatus;
import site.yongdonfarm.loan.repository.ChildLoanListRepository;
import site.yongdonfarm.loan.repository.ChildLoanRepository;
import site.yongdonfarm.loan.repository.ChildLoanStatusHistoryRepository;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.entity.Role;
import site.yongdonfarm.user.entity.User;
import site.yongdonfarm.user.repository.ChildRepository;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
@Transactional
public class LoanApproveService {

    private final ChildRepository childRepository;
    private final ChildLoanRepository childLoanRepository;
    private final ChildLoanStatusHistoryRepository childLoanStatusHistoryRepository;
    private final ChildLoanListRepository childLoanListRepository;

    private final DemandDepositReader demandDepositReader;
    private final DemandDepositAccountOwnershipReader demandDepositAccountOwnershipReader;
    private final SsafyDemandDepositRequestFactory ssafyDemandDepositRequestFactory;
    private final SsafyDemandDepositClient ssafyDemandDepositClient;
    private final AiChatCacheRepository aiChatCacheRepository;

    private static final int LOAN_APPROVE_CREDIT_SCORE_DELTA = -10;

    private final CreditScoreAppender creditScoreAppender;

    public void approveLoan(
            AuthenticatedUser authenticatedUser,
            Long childId,
            ApproveChildLoanRequest request
    ) {
        validateParentRole(authenticatedUser);

        Child child = childRepository.findById(childId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_NOT_FOUND));

        validateParentOwnership(authenticatedUser, child);

        ChildLoan childLoan = childLoanRepository.findById(request.userLoanId())
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_LOAN_NOT_FOUND));

        validateLoanOwnership(childLoan, childId);
        validateLoanStatus(childLoan);

        User parent = child.getParent();
        User childUser = child.getChildUser();

        DemandDepositInfo parentAccount = demandDepositReader.read(parent.getUserKey());
        DemandDepositInfo childAccount = demandDepositReader.read(childUser.getUserKey());

        validateOwnedWithdrawalAccount(parent.getUserKey(), parentAccount.accountNumber());
        validateSameAccount(parentAccount.accountNumber(), childAccount.accountNumber());

        UpdateDemandDepositAccountTransferRequest ssafyRequest =
                ssafyDemandDepositRequestFactory.transfer(
                        parent.getUserKey(),
                        childAccount.accountNumber(),
                        MoneyTransferType.LOAN_DEPOSIT.getMemo(),
                        String.valueOf(childLoan.getPrincipalAmount()),
                        parentAccount.accountNumber(),
                        MoneyTransferType.LOAN_WITHDRAW.getMemo()
                );

        ssafyDemandDepositClient.transfer(ssafyRequest);

        aiChatCacheRepository.deleteTodayCacheAndLock(childUser.getId());

        childLoan.approve();

        childLoanStatusHistoryRepository.save(
                ChildLoanStatusHistory.createChildLoanStatusHistory(
                        childLoan.getId(),
                        childLoan.getStatus()
                )
        );

        childLoanListRepository.save(
                ChildLoanList.createChildLoanList(
                        childLoan,
                        childLoan.getPrincipalAmount(),
                        childLoan.getRemainingAmount()
                )
        );

        creditScoreAppender.append(
                child,
                LOAN_APPROVE_CREDIT_SCORE_DELTA,
                EventType.LOAN,
                childLoan.getId()
        );
    }

    private void validateParentRole(AuthenticatedUser authenticatedUser) {
        if (authenticatedUser.role() != Role.ROLE_PARENT) {
            throw new GlobalException(ErrorCode.ACCESS_DENIED);
        }
    }

    private void validateParentOwnership(AuthenticatedUser authenticatedUser, Child child) {
        User parent = child.getParent();

        if (parent == null || !parent.getId().equals(authenticatedUser.userId())) {
            throw new GlobalException(ErrorCode.FORBIDDEN_CHILD_ACCESS);
        }
    }

    private void validateLoanOwnership(ChildLoan childLoan, Long childId) {
        if (!childLoan.getChild().getId().equals(childId)) {
            throw new GlobalException(ErrorCode.CHILD_LOAN_NOT_FOUND);
        }
    }

    private void validateLoanStatus(ChildLoan childLoan) {
        if (childLoan.getStatus() != LoanStatus.WAIT) {
            throw new GlobalException(ErrorCode.INVALID_LOAN_STATUS);
        }
    }

    private void validateOwnedWithdrawalAccount(String userKey, String withdrawalAccountNumber) {
        boolean exists = demandDepositAccountOwnershipReader.exists(userKey, withdrawalAccountNumber);

        if (!exists) {
            throw new GlobalException(ErrorCode.FORBIDDEN_ACCOUNT_ACCESS);
        }
    }

    private void validateSameAccount(String withdrawalAccountNumber, String depositAccountNumber) {
        if (withdrawalAccountNumber.equals(depositAccountNumber)) {
            throw new GlobalException(ErrorCode.INVALID_TRANSFER_ACCOUNT);
        }
    }
}
