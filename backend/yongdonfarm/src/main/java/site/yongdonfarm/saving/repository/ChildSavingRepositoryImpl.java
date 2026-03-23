package site.yongdonfarm.saving.repository;

import com.querydsl.core.types.Projections;
import com.querydsl.jpa.impl.JPAQueryFactory;
import lombok.RequiredArgsConstructor;
import site.yongdonfarm.credit.dto.response.CreditEventInfo;

import java.util.List;

import static site.yongdonfarm.saving.entity.QChildSaving.childSaving;
import static site.yongdonfarm.saving.entity.QSaving.saving;

@RequiredArgsConstructor
public class ChildSavingRepositoryImpl implements ChildSavingRepositoryCustom{
    private final JPAQueryFactory queryFactory;

    @Override
    public List<CreditEventInfo> findCreditEventInfosByChildSavingIds(List<Long> childSavingIds){
        return queryFactory
                .select(Projections.constructor(
                        CreditEventInfo.class,
                        childSaving.id,
                        saving.name,
                        childSaving.status.stringValue()
                ))
                .from(childSaving)
                .join(saving).on(childSaving.savingId.eq(saving.id))
                .where(childSaving.id.in(childSavingIds))
                .fetch();
    }
}
