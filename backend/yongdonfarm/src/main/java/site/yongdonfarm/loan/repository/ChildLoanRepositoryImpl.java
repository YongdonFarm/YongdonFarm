package site.yongdonfarm.loan.repository;

import com.querydsl.jpa.impl.JPAQueryFactory;
import lombok.RequiredArgsConstructor;
import site.yongdonfarm.loan.entity.LoanStatus;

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
}
