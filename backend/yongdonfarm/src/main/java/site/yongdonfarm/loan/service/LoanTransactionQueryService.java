package site.yongdonfarm.loan.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.external.ssafy.enums.TransactionFilterType;
import site.yongdonfarm.loan.dto.LoanTransactionAmountType;
import site.yongdonfarm.loan.dto.LoanTransactionQueryCondition;
import site.yongdonfarm.loan.dto.request.LoanTransactionSearchRequest;
import site.yongdonfarm.loan.dto.response.LoanTransactionItemResponse;
import site.yongdonfarm.loan.dto.response.LoanTransactionLoanResponse;
import site.yongdonfarm.loan.dto.response.LoanTransactionSearchResponse;
import site.yongdonfarm.loan.entity.ChildLoan;
import site.yongdonfarm.loan.entity.ChildLoanList;
import site.yongdonfarm.loan.reader.ChildLoanDetailReader;
import site.yongdonfarm.loan.repository.ChildLoanListRepository;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;
import site.yongdonfarm.user.entity.Role;

import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class LoanTransactionQueryService {

    private final ChildLoanDetailReader childLoanDetailReader;
    private final ChildLoanListRepository childLoanListRepository;

    public LoanTransactionSearchResponse searchByChild(
            AuthenticatedUser user,
            Long userLoanId,
            LoanTransactionSearchRequest request
    ) {
        ChildLoan childLoan = getValidatedLoan(userLoanId, request);
        validateChildOwner(user, childLoan);
        return createResponse(childLoan, request, false);
    }

    public LoanTransactionSearchResponse searchByParent(
            AuthenticatedUser user,
            Long childId,
            Long userLoanId,
            LoanTransactionSearchRequest request
    ) {
        ChildLoan childLoan = getValidatedLoan(userLoanId, request);
        validateParentOwner(user, childId, childLoan);
        return createResponse(childLoan, request, true);
    }

    private ChildLoan getValidatedLoan(
            Long userLoanId,
            LoanTransactionSearchRequest request
    ) {
        validateDateRange(request);
        return childLoanDetailReader.read(userLoanId);
    }

    private LoanTransactionSearchResponse createResponse(
            ChildLoan childLoan,
            LoanTransactionSearchRequest request,
            boolean reverseAmount
    ) {
        LoanTransactionQueryCondition condition = createCondition(childLoan.getId(), request);

        List<ChildLoanList> histories = childLoanListRepository.searchByCondition(condition);

        LoanTransactionLoanResponse loan = new LoanTransactionLoanResponse(
                childLoan.getId(),
                childLoan.getName(),
                childLoan.getRemainingAmount(),
                childLoan.getPrincipalAmount()
        );

        List<LoanTransactionItemResponse> transactions = histories.stream()
                .map(history -> toTransactionItemResponse(history, reverseAmount))
                .toList();

        return new LoanTransactionSearchResponse(loan, transactions);
    }

    private LoanTransactionQueryCondition createCondition(
            Long childLoanId,
            LoanTransactionSearchRequest request
    ) {
        LocalDateTime start = request.dateFrom().atStartOfDay();
        LocalDateTime end = request.dateTo().atTime(LocalTime.of(23, 59, 59));

        return new LoanTransactionQueryCondition(
                childLoanId,
                start,
                end,
                mapAmountType(request.type()),
                request.sort()
        );
    }

    private LoanTransactionAmountType mapAmountType(TransactionFilterType type) {
        if (type == TransactionFilterType.ALL) {
            return LoanTransactionAmountType.ALL;
        }
        if (type == TransactionFilterType.DEPOSIT) {
            return LoanTransactionAmountType.POSITIVE;
        }
        return LoanTransactionAmountType.NEGATIVE;
    }

    private LoanTransactionItemResponse toTransactionItemResponse(
            ChildLoanList history,
            boolean reverseAmount
    ) {
        long amount = history.getAmount();

        if (reverseAmount) {
            amount = -amount;
        }

        return new LoanTransactionItemResponse(
                history.getId(),
                history.getTradeAt(),
                amount,
                history.getRemainingAmount()
        );
    }

    private void validateDateRange(LoanTransactionSearchRequest request) {
        if (request.dateFrom().isAfter(request.dateTo())) {
            throw new GlobalException(ErrorCode.INVALID_DATE_RANGE);
        }
    }

    private void validateChildOwner(AuthenticatedUser user, ChildLoan childLoan) {
        if (!childLoan.getChild().getId().equals(user.userId())) {
            throw new GlobalException(ErrorCode.ACCESS_DENIED);
        }
    }

    private void validateParentOwner(
            AuthenticatedUser user,
            Long childId,
            ChildLoan childLoan
    ) {
        if (user.role() != Role.ROLE_PARENT) {
            throw new GlobalException(ErrorCode.ACCESS_DENIED);
        }

        if (!childLoan.getChild().getId().equals(childId)) {
            throw new GlobalException(ErrorCode.CHILD_LOAN_NOT_FOUND);
        }

        if (childLoan.getParent() == null || !childLoan.getParent().getId().equals(user.userId())) {
            throw new GlobalException(ErrorCode.ACCESS_DENIED);
        }
    }
}
