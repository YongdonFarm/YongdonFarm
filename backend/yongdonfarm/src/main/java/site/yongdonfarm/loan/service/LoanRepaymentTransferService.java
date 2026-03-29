package site.yongdonfarm.loan.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.ai.repository.AiChatCacheRepository;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.demand_deposit.constant.MoneyTransferType;
import site.yongdonfarm.demand_deposit.dto.response.DemandDepositBalanceResponse;
import site.yongdonfarm.demand_deposit.reader.DemandDepositAccountOwnershipReader;
import site.yongdonfarm.demand_deposit.reader.DemandDepositBalanceReader;
import site.yongdonfarm.external.ssafy.client.SsafyDemandDepositClient;
import site.yongdonfarm.external.ssafy.factory.SsafyDemandDepositRequestFactory;
import site.yongdonfarm.loan.dto.request.LoanRepaymentTransferRequest;
import site.yongdonfarm.loan.entity.ChildLoan;
import site.yongdonfarm.loan.entity.ChildLoanList;
import site.yongdonfarm.loan.entity.LoanStatus;
import site.yongdonfarm.loan.repository.ChildLoanListRepository;
import site.yongdonfarm.loan.repository.ChildLoanRepository;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;
import site.yongdonfarm.user.entity.User;

@Service
@RequiredArgsConstructor
@Transactional
public class LoanRepaymentTransferService {

    private final ChildLoanRepository childLoanRepository;
    private final ChildLoanListRepository childLoanListRepository;

    private final DemandDepositAccountOwnershipReader demandDepositAccountOwnershipReader;
    private final DemandDepositBalanceReader demandDepositBalanceReader;

    private final SsafyDemandDepositClient ssafyDemandDepositClient;
    private final SsafyDemandDepositRequestFactory ssafyDemandDepositRequestFactory;
    private final AiChatCacheRepository aiChatCacheRepository;

    public void repay(AuthenticatedUser authenticatedUser, Long userLoanId, LoanRepaymentTransferRequest request) {
        ChildLoan childLoan = childLoanRepository.findDetailById(userLoanId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_LOAN_NOT_FOUND));

        validateChildAccess(authenticatedUser.userId(), childLoan);
        validateLoanStatus(childLoan);
        validateDifferentAccount(request.withdrawalAccountNumber(), request.depositAccountNumber());

        User child = childLoan.getChild();
        User parent = childLoan.getParent();

        validateLoanAccounts(child.getUserKey(), parent.getUserKey(), request);
        validateAmount(childLoan, request.amount());
        validateBalance(child.getUserKey(), request.withdrawalAccountNumber(), request.amount());

        transfer(
                child.getUserKey(),
                request.withdrawalAccountNumber(),
                request.depositAccountNumber(),
                request.amount(),
                MoneyTransferType.LOAN_REPAYMENT.getMemo(),
                MoneyTransferType.LOAN_REPAYMENT.getMemo()
        );

        aiChatCacheRepository.deleteTodayCacheAndLock(child.getId());

        childLoan.repay(request.amount());

        childLoanListRepository.save(
                ChildLoanList.createChildLoanList(
                        childLoan,
                        -request.amount(),
                        childLoan.getRemainingAmount()
                )
        );
    }

    private void validateChildAccess(Long loginUserId, ChildLoan childLoan) {
        if (!childLoan.getChild().getId().equals(loginUserId)) {
            throw new GlobalException(ErrorCode.ACCESS_DENIED);
        }
    }

    private void validateLoanStatus(ChildLoan childLoan) {
        if (childLoan.getStatus() != LoanStatus.ACTIVE && childLoan.getStatus() != LoanStatus.OVERDUE) {
            throw new GlobalException(ErrorCode.INVALID_LOAN_STATUS);
        }
    }

    private void validateDifferentAccount(String withdrawalAccountNumber, String depositAccountNumber) {
        if (withdrawalAccountNumber.equals(depositAccountNumber)) {
            throw new GlobalException(ErrorCode.INVALID_TRANSFER_ACCOUNT);
        }
    }

    private void validateLoanAccounts(
            String childUserKey,
            String parentUserKey,
            LoanRepaymentTransferRequest request
    ) {
        boolean childOwnsWithdrawal =
                demandDepositAccountOwnershipReader.exists(childUserKey, request.withdrawalAccountNumber());
        boolean parentOwnsDeposit =
                demandDepositAccountOwnershipReader.exists(parentUserKey, request.depositAccountNumber());

        if (!childOwnsWithdrawal || !parentOwnsDeposit) {
            throw new GlobalException(ErrorCode.FORBIDDEN_ACCOUNT_ACCESS);
        }
    }

    private void validateAmount(ChildLoan childLoan, Long amount) {
        if (amount > childLoan.getRemainingAmount()) {
            throw new GlobalException(ErrorCode.INVALID_LOAN_REPAYMENT_AMOUNT);
        }
    }

    private void validateBalance(String userKey, String accountNumber, Long amount) {
        DemandDepositBalanceResponse balanceResponse =
                demandDepositBalanceReader.read(userKey, accountNumber);

        if (balanceResponse.balance() < amount) {
            throw new GlobalException(ErrorCode.INVALID_TRANSFER_ACCOUNT);
        }
    }

    private void transfer(
            String userKey,
            String withdrawalAccountNumber,
            String depositAccountNumber,
            Long amount,
            String withdrawalMemo,
            String depositMemo
    ) {
        ssafyDemandDepositClient.transfer(
                ssafyDemandDepositRequestFactory.transfer(
                        userKey,
                        depositAccountNumber,
                        depositMemo,
                        String.valueOf(amount),
                        withdrawalAccountNumber,
                        withdrawalMemo
                )
        );
    }
}
