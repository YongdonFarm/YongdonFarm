package site.yongdonfarm.deposit.repository;

import com.querydsl.core.types.Projections;
import com.querydsl.jpa.impl.JPAQueryFactory;
import lombok.RequiredArgsConstructor;

import site.yongdonfarm.credit.dto.response.CreditEventInfo;

import java.util.List;

import static site.yongdonfarm.deposit.entity.QChildDeposit.childDeposit;
import static site.yongdonfarm.deposit.entity.QDeposit.deposit;

@RequiredArgsConstructor
public class ChildDepositRepositoryImpl implements ChildDepositRepositoryCustom {
    private final JPAQueryFactory queryFactory;

    @Override
    public List<CreditEventInfo> findCreditEventInfosByChildDepositIds(List<Long> childDepositIds){
        return queryFactory
                .select(Projections.constructor(
                        CreditEventInfo.class,
                        childDeposit.id,
                        deposit.name,
                        childDeposit.status.stringValue()
                ))
                .from(childDeposit)
                .join(deposit).on(childDeposit.depositId.eq(deposit.id))
                .where(childDeposit.id.in(childDepositIds))
                .fetch();
    }
}
