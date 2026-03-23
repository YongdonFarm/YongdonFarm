package site.yongdonfarm.credit.repository;

import com.querydsl.jpa.impl.JPAQueryFactory;
import lombok.RequiredArgsConstructor;
import site.yongdonfarm.credit.entity.CreditScore;

import java.util.List;

import static site.yongdonfarm.credit.entity.QCreditScore.creditScore;
import static site.yongdonfarm.user.entity.QUser.user;

@RequiredArgsConstructor
public class CreditScoreRepositoryImpl implements CreditScoreRepositoryCustom {
    private final JPAQueryFactory queryFactory;

    @Override
    public List<CreditScore> findCreditScoresByChildId(Long childId, int offset, int limit){
        return queryFactory
                .selectFrom(creditScore)
                .join(creditScore.child, user).fetchJoin()
                .where(creditScore.child.id.eq(childId))
                .orderBy(creditScore.createdAt.desc(), creditScore.id.desc())
                .offset(offset)
                .limit(limit)
                .fetch();
    }
}
