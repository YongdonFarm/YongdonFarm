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

import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class LoanTransactionQueryService {

    private final ChildLoanDetailReader childLoanDetailReader;
    private final ChildLoanListRepository childLoanListRepository;

    public LoanTransactionSearchResponse search(
            AuthenticatedUser user,
            Long userLoanId,
            LoanTransactionSearchRequest request
    ) {
        validateDateRange(request);

        ChildLoan childLoan = childLoanDetailReader.read(userLoanId);
        validateOwner(user, childLoan);

        LoanTransactionQueryCondition condition = createCondition(childLoan.getId(), request);

        List<ChildLoanList> histories = childLoanListRepository.searchByCondition(condition);

        LoanTransactionLoanResponse loan = new LoanTransactionLoanResponse(
                childLoan.getId(),
                childLoan.getName(),
                childLoan.getRemainingAmount(),
                childLoan.getPrincipalAmount()
        );

        List<LoanTransactionItemResponse> transactions = histories.stream()
                .map(this::toTransactionItemResponse)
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

    private LoanTransactionItemResponse toTransactionItemResponse(ChildLoanList history) {
        return new LoanTransactionItemResponse(
                history.getId(),
                history.getTradeAt(),
                history.getAmount(),
                history.getRemainingAmount(),
                null
        );
    }

    private void validateDateRange(LoanTransactionSearchRequest request) {
        if (request.dateFrom().isAfter(request.dateTo())) {
            throw new GlobalException(ErrorCode.INVALID_DATE_RANGE);
        }
    }

    private void validateOwner(AuthenticatedUser user, ChildLoan childLoan) {
        if (!childLoan.getChild().getId().equals(user.userId())) {
            throw new GlobalException(ErrorCode.ACCESS_DENIED);
        }
    }
}
