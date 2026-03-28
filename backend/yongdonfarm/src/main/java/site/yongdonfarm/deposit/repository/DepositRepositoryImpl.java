package site.yongdonfarm.deposit.repository;

import com.querydsl.core.types.Projections;
import com.querydsl.core.types.dsl.BooleanExpression;
import com.querydsl.core.types.dsl.CaseBuilder;
import com.querydsl.jpa.JPAExpressions;
import com.querydsl.jpa.impl.JPAQueryFactory;
import lombok.RequiredArgsConstructor;
import site.yongdonfarm.deposit.dto.response.DepositProductInfo;
import site.yongdonfarm.deposit.entity.Deposit;
import site.yongdonfarm.deposit.entity.DepositStatus;

import java.util.List;

import static site.yongdonfarm.deposit.entity.QChildDeposit.childDeposit;
import static site.yongdonfarm.deposit.entity.QDeposit.deposit;
import static site.yongdonfarm.user.entity.QChild.child;

@RequiredArgsConstructor
public class DepositRepositoryImpl implements DepositRepositoryCustom {

    private final JPAQueryFactory queryFactory;

    @Override
    public List<DepositProductInfo> findDepositProductInfos(
            Long userId,
            Boolean availableCursor,
            Long productIdCursor,
            int size
    ) {
        return queryFactory
                .select(Projections.constructor(
                        DepositProductInfo.class,
                        deposit.id,
                        deposit.name,
                        deposit.content,
                        deposit.minAmount,
                        deposit.maxAmount,
                        deposit.period,
                        deposit.rate,
                        deposit.minCreditScore,
                        isAvailable(userId)
                ))
                .from(deposit)
                .where(
                        cursorCondition(userId, availableCursor, productIdCursor),
                        notExistsActiveChildDeposit(userId)
                )
                .orderBy(
                        new CaseBuilder()
                                .when(isAvailable(userId)).then(1)
                                .otherwise(0)
                                .desc(),
                        deposit.id.desc()
                )
                .limit(size + 1L)
                .fetch();
    }

    @Override
    public Long countAvailableDeposits(Long userId) {
        Long count = queryFactory
                .select(deposit.count())
                .from(deposit)
                .where(notExistsActiveChildDeposit(userId))
                .fetchOne();

        return count == null ? 0L : count;
    }

    @Override
    public Deposit findDepositById(Long productId) {
        return queryFactory
                .selectFrom(deposit)
                .where(deposit.id.eq(productId))
                .fetchOne();
    }

    private BooleanExpression isAvailable(Long userId) {
        return deposit.minCreditScore.loe(
                JPAExpressions
                        .select(child.creditScore)
                        .from(child)
                        .where(child.id.eq(userId))
        );
    }

    private BooleanExpression cursorCondition(
            Long userId,
            Boolean availableCursor,
            Long productIdCursor
    ) {
        if (availableCursor == null || productIdCursor == null) {
            return null;
        }

        BooleanExpression available = isAvailable(userId);
        BooleanExpression unavailable = available.not();

        if (availableCursor) {
            return available.and(deposit.id.lt(productIdCursor))
                    .or(unavailable);
        }

        return unavailable.and(deposit.id.lt(productIdCursor));
    }

    private BooleanExpression notExistsActiveChildDeposit(Long userId) {
        return JPAExpressions
                .selectOne()
                .from(childDeposit)
                .where(
                        childDeposit.child.id.eq(userId),
                        childDeposit.depositId.eq(deposit.id),
                        childDeposit.status.eq(DepositStatus.ACTIVE)
                )
                .notExists();
    }
}
