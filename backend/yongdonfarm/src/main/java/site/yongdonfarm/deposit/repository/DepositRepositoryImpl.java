package site.yongdonfarm.deposit.repository;

import com.querydsl.core.types.Projections;
import com.querydsl.jpa.impl.JPAQueryFactory;
import lombok.RequiredArgsConstructor;
import site.yongdonfarm.deposit.dto.response.DepositProductDetailResponse;
import site.yongdonfarm.deposit.dto.response.DepositProductInfo;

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
    public DepositProductDetailResponse findDepositProductDetail(Long productId) {
        return queryFactory
                .select(Projections.constructor(
                        DepositProductDetailResponse.class,
                        deposit.id,
                        deposit.name,
                        deposit.description,
                        deposit.rate,
                        deposit.period,
                        deposit.minAmount.longValue(),
                        deposit.maxAmount.longValue(),
                        deposit.depositFeat,
                        deposit.minCreditScore,
                        deposit.content,
                        deposit.interestMethodDescription,
                        deposit.increase
                ))
                .from(deposit)
                .where(deposit.id.eq(productId))
                .fetchOne();
    }
}
