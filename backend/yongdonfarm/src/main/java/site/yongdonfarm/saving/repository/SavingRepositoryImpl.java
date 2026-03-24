package site.yongdonfarm.saving.repository;

import com.querydsl.core.types.Projections;
import com.querydsl.jpa.impl.JPAQueryFactory;
import lombok.RequiredArgsConstructor;
import site.yongdonfarm.saving.dto.response.SavingProductInfo;
import site.yongdonfarm.saving.entity.Saving;

import java.util.List;

import static site.yongdonfarm.saving.entity.QSaving.saving;

@RequiredArgsConstructor
public class SavingRepositoryImpl implements SavingRepositoryCustom{
    private final JPAQueryFactory queryFactory;
    @Override
    public List<SavingProductInfo> findSavingProductInfos(Long cursor, int size){
        return queryFactory
                .select(Projections.constructor(
                        SavingProductInfo.class,
                        saving.id,
                        saving.name,
                        saving.content,
                        saving.minAmount,
                        saving.maxAmount,
                        saving.period,
                        saving.rate
                ))
                .from(saving)
                .where(cursorLt(cursor))
                .orderBy(saving.id.desc())
                .limit(size + 1L)
                .fetch();
    }
    private com.querydsl.core.types.dsl.BooleanExpression cursorLt(Long cursor) {
        return cursor == null ? null : saving.id.lt(cursor);
    }

    @Override
    public Saving findSavingById(Long productId) {
        return queryFactory
                .selectFrom(saving)
                .where(saving.id.eq(productId))
                .fetchOne();
    }
}
