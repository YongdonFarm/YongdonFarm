package site.yongdonfarm.loan.repository;

import com.querydsl.core.types.Projections;
import com.querydsl.jpa.impl.JPAQueryFactory;
import lombok.RequiredArgsConstructor;
import site.yongdonfarm.credit.dto.response.CreditEventInfo;
import site.yongdonfarm.loan.entity.LoanStatus;

import java.util.List;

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
}
