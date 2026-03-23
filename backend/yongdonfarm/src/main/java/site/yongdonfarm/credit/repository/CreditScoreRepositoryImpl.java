package site.yongdonfarm.credit.repository;

import com.querydsl.core.types.dsl.BooleanExpression;
import com.querydsl.jpa.impl.JPAQueryFactory;
import lombok.RequiredArgsConstructor;
import site.yongdonfarm.credit.entity.CreditScore;

import java.time.LocalDateTime;
import java.util.List;

import static site.yongdonfarm.credit.entity.QCreditScore.creditScore;
import static site.yongdonfarm.user.entity.QUser.user;

@RequiredArgsConstructor
public class CreditScoreRepositoryImpl implements CreditScoreRepositoryCustom {
    private final JPAQueryFactory queryFactory;

    @Override
    public List<CreditScore> findCreditScoresByChildWithCursor(
            Long childId,
            LocalDateTime cursorCreatedAt,
            Long cursorId,
            int limit
    ){
        return queryFactory
                .selectFrom(creditScore)
                .join(creditScore.child, user).fetchJoin()
                .where(
                        creditScore.child.id.eq(childId),
                        ltCursor(cursorCreatedAt, cursorId)
                )
                .orderBy(creditScore.createdAt.desc(), creditScore.id.desc())
                .limit(limit)
                .fetch();
    }

    private BooleanExpression ltCursor(LocalDateTime cursorCreatedAt, Long cursorId) {
        if (cursorCreatedAt == null || cursorId == null) {
            return null;
        }

        return creditScore.createdAt.lt(cursorCreatedAt)
                .or(
                        creditScore.createdAt.eq(cursorCreatedAt)
                                .and(creditScore.id.lt(cursorId))
                );
    }
}
