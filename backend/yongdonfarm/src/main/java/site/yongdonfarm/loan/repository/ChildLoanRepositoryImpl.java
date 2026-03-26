package site.yongdonfarm.loan.repository;

import com.querydsl.core.types.Projections;
import com.querydsl.jpa.impl.JPAQueryFactory;
import lombok.RequiredArgsConstructor;
import site.yongdonfarm.credit.dto.response.CreditEventInfo;
import site.yongdonfarm.loan.dto.response.UserLoanItem;
import site.yongdonfarm.loan.dto.response.WaitLoanItem;
import site.yongdonfarm.loan.entity.ChildLoan;
import site.yongdonfarm.loan.entity.LoanStatus;

import java.util.List;
import java.util.Optional;

import static site.yongdonfarm.loan.entity.QChildLoan.childLoan;

@RequiredArgsConstructor
public class ChildLoanRepositoryImpl implements ChildLoanRepositoryCustom {

    private final JPAQueryFactory queryFactory;

    @Override
    public Long sumRemainingAmountByChildId(Long childId) {
        Long result = queryFactory
                .select(childLoan.remainingAmount.sumLong().coalesce(0L))
                .from(childLoan)
                .where(
                        childLoan.child.id.eq(childId),
                        childLoan.status.in(LoanStatus.ACTIVE, LoanStatus.OVERDUE)
                )
                .fetchOne();

        return result == null ? 0L : result;
    }

    @Override
    public List<CreditEventInfo> findCreditEventInfosByChildLoanIds(List<Long> childLoanIds) {
        return queryFactory
                .select(Projections.constructor(
                        CreditEventInfo.class,
                        childLoan.id,
                        childLoan.name,
                        childLoan.status.stringValue()
                ))
                .from(childLoan)
                .where(childLoan.id.in(childLoanIds))
                .fetch();
    }

    @Override
    public List<UserLoanItem> findUserLoansByChildId(Long childId) {
        return queryFactory
                .select(Projections.constructor(
                        UserLoanItem.class,
                        childLoan.id,
                        childLoan.name,
                        childLoan.joinedAt.stringValue(),
                        childLoan.rate,
                        childLoan.principalAmount,
                        childLoan.remainingAmount
                ))
                .from(childLoan)
                .where(
                        childLoan.child.id.eq(childId),
                        childLoan.status.in(LoanStatus.ACTIVE, LoanStatus.OVERDUE)
                )
                .fetch();
    }

    @Override
    public List<WaitLoanItem> findWaitLoansByChildId(Long childId) {
        return queryFactory
                .select(Projections.constructor(
                        WaitLoanItem.class,
                        childLoan.id,
                        childLoan.name,
                        childLoan.principalAmount
                ))
                .from(childLoan)
                .where(
                        childLoan.child.id.eq(childId),
                        childLoan.status.eq(LoanStatus.WAIT)
                )
                .fetch();
    }

    @Override
    public Optional<ChildLoan> findDetailById(Long childLoanId) {
        return Optional.ofNullable(
                queryFactory
                        .selectFrom(childLoan)
                        .join(childLoan.parent).fetchJoin()
                        .join(childLoan.child).fetchJoin()
                        .where(childLoan.id.eq(childLoanId))
                        .fetchOne()
        );
    }
}
