package site.yongdonfarm.saving.repository;

import com.querydsl.core.types.Projections;
import com.querydsl.core.types.dsl.BooleanExpression;
import com.querydsl.core.types.dsl.CaseBuilder;
import com.querydsl.jpa.JPAExpressions;
import com.querydsl.jpa.impl.JPAQueryFactory;
import lombok.RequiredArgsConstructor;
import site.yongdonfarm.saving.dto.response.SavingProductInfo;
import site.yongdonfarm.saving.entity.Saving;
import site.yongdonfarm.saving.entity.SavingStatus;

import java.util.List;

import static site.yongdonfarm.saving.entity.QChildSaving.childSaving;
import static site.yongdonfarm.saving.entity.QSaving.saving;
import static site.yongdonfarm.user.entity.QChild.child;

@RequiredArgsConstructor
public class SavingRepositoryImpl implements SavingRepositoryCustom {

    private final JPAQueryFactory queryFactory;

    @Override
    public List<SavingProductInfo> findSavingProductInfos(
            Long userId,
            Boolean availableCursor,
            Long productIdCursor,
            int size
    ) {
        return queryFactory
                .select(Projections.constructor(
                        SavingProductInfo.class,
                        saving.id,
                        saving.name,
                        saving.content,
                        saving.minAmount,
                        saving.maxAmount,
                        saving.period,
                        saving.rate,
                        saving.minCreditScore,
                        isAvailable(userId)
                ))
                .from(saving)
                .where(
                        cursorCondition(userId, availableCursor, productIdCursor),
                        notExistsActiveChildSaving(userId)
                )
                .orderBy(
                        new CaseBuilder()
                                .when(isAvailable(userId)).then(1)
                                .otherwise(0)
                                .desc(),
                        saving.id.desc()
                )
                .limit(size + 1L)
                .fetch();
    }

    @Override
    public Long countAvailableSavings(Long userId) {
        Long count = queryFactory
                .select(saving.count())
                .from(saving)
                .where(notExistsActiveChildSaving(userId))
                .fetchOne();

        return count == null ? 0L : count;
    }

    @Override
    public Saving findSavingById(Long productId) {
        return queryFactory
                .selectFrom(saving)
                .where(saving.id.eq(productId))
                .fetchOne();
    }

    private BooleanExpression isAvailable(Long userId) {
        return saving.minCreditScore.loe(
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
            return available.and(saving.id.lt(productIdCursor))
                    .or(unavailable);
        }

        return unavailable.and(saving.id.lt(productIdCursor));
    }

    private BooleanExpression notExistsActiveChildSaving(Long userId) {
        return JPAExpressions
                .selectOne()
                .from(childSaving)
                .where(
                        childSaving.child.id.eq(userId),
                        childSaving.savingId.eq(saving.id),
                        childSaving.status.eq(SavingStatus.ACTIVE)
                )
                .notExists();
    }
}
