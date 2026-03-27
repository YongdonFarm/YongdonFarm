package site.yongdonfarm.deposit.repository;

import com.querydsl.core.types.Projections;
import com.querydsl.jpa.JPAExpressions;
import com.querydsl.jpa.impl.JPAQueryFactory;
import lombok.RequiredArgsConstructor;
import site.yongdonfarm.deposit.dto.response.DepositProductInfo;
import site.yongdonfarm.deposit.entity.Deposit;
import site.yongdonfarm.deposit.entity.DepositStatus;

import java.util.List;

import static site.yongdonfarm.deposit.entity.QChildDeposit.childDeposit;
import static site.yongdonfarm.deposit.entity.QDeposit.deposit;

@RequiredArgsConstructor
public class DepositRepositoryImpl implements DepositRepositoryCustom {

    private final JPAQueryFactory queryFactory;

    @Override
    public List<DepositProductInfo> findDepositProductInfos(Long userId, Long cursor, int size) {
        return queryFactory
                .select(Projections.constructor(
                        DepositProductInfo.class,
                        deposit.id,
                        deposit.name,
                        deposit.content,
                        deposit.minAmount,
                        deposit.maxAmount,
                        deposit.period,
                        deposit.rate
                ))
                .from(deposit)
                .where(
                        cursorLt(cursor),
                        notExistsActiveChildDeposit(userId)
                )
                .orderBy(deposit.id.desc())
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

    private com.querydsl.core.types.dsl.BooleanExpression cursorLt(Long cursor) {
        return cursor == null ? null : deposit.id.lt(cursor);
    }

    private com.querydsl.core.types.dsl.BooleanExpression notExistsActiveChildDeposit(Long userId) {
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
