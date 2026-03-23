package site.yongdonfarm.deposit.repository;

import com.querydsl.core.types.Projections;
import com.querydsl.jpa.impl.JPAQueryFactory;
import lombok.RequiredArgsConstructor;
import site.yongdonfarm.deposit.dto.response.DepositProductInfo;
import site.yongdonfarm.deposit.entity.Deposit;

import java.util.List;

import static site.yongdonfarm.deposit.entity.QDeposit.deposit;

@RequiredArgsConstructor
public class DepositRepositoryImpl implements DepositRepositoryCustom {
    private final JPAQueryFactory queryFactory;
    @Override
    public List<DepositProductInfo> findDepositProductInfos(Long cursor, int size){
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
                .where(cursorLt(cursor))
                .orderBy(deposit.id.desc())
                .limit(size + 1L)
                .fetch();
    }
    private com.querydsl.core.types.dsl.BooleanExpression cursorLt(Long cursor) {
        return cursor == null ? null : deposit.id.lt(cursor);
    }

    @Override
    public Deposit findDepositById(Long productId) {
        return queryFactory
                .selectFrom(deposit)
                .where(deposit.id.eq(productId))
                .fetchOne();
    }
}
