package site.yongdonfarm.loan.repository;

import com.querydsl.core.types.Order;
import com.querydsl.core.types.OrderSpecifier;
import com.querydsl.core.types.dsl.BooleanExpression;
import com.querydsl.jpa.impl.JPAQueryFactory;
import lombok.RequiredArgsConstructor;
import site.yongdonfarm.external.ssafy.enums.TransactionSortType;
import site.yongdonfarm.loan.dto.LoanTransactionAmountType;
import site.yongdonfarm.loan.dto.LoanTransactionQueryCondition;
import site.yongdonfarm.loan.entity.ChildLoanList;

import java.time.LocalDateTime;
import java.util.List;

import static com.querydsl.core.types.Order.*;
import static site.yongdonfarm.loan.dto.LoanTransactionAmountType.*;
import static site.yongdonfarm.loan.entity.QChildLoanList.childLoanList;

@RequiredArgsConstructor
public class ChildLoanListRepositoryImpl implements ChildLoanListRepositoryCustom {

    private final JPAQueryFactory queryFactory;

    @Override
    public List<ChildLoanList> searchByCondition(LoanTransactionQueryCondition condition) {
        return queryFactory
                .selectFrom(childLoanList)
                .join(childLoanList.childLoan).fetchJoin()
                .where(
                        childLoanIdEq(condition.childLoanId()),
                        tradeAtBetween(condition.start(), condition.end()),
                        amountTypeEq(condition.amountType())
                )
                .orderBy(
                        tradeAtOrder(condition.sort()),
                        idOrder(condition.sort())
                )
                .fetch();
    }

    private BooleanExpression childLoanIdEq(Long childLoanId) {
        return childLoanList.childLoan.id.eq(childLoanId);
    }

    private BooleanExpression tradeAtBetween(LocalDateTime start, LocalDateTime end) {
        return childLoanList.tradeAt.between(start, end);
    }

    private BooleanExpression amountTypeEq(LoanTransactionAmountType amountType) {
        if (amountType == ALL) {
            return null;
        }
        if (amountType == POSITIVE) {
            return childLoanList.amount.gt(0L);
        }
        return childLoanList.amount.lt(0L);
    }

    private OrderSpecifier<?> tradeAtOrder(TransactionSortType sort) {
        return sort == TransactionSortType.OLDEST
                ? new OrderSpecifier<>(ASC, childLoanList.tradeAt)
                : new OrderSpecifier<>(DESC, childLoanList.tradeAt);
    }

    private OrderSpecifier<?> idOrder(TransactionSortType sort) {
        return sort == TransactionSortType.OLDEST
                ? new OrderSpecifier<>(ASC, childLoanList.id)
                : new OrderSpecifier<>(DESC, childLoanList.id);
    }
}
