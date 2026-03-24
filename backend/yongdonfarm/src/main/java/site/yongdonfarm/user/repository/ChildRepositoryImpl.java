package site.yongdonfarm.user.repository;

import com.querydsl.core.types.dsl.Expressions;
import com.querydsl.core.types.Projections;
import com.querydsl.jpa.JPAExpressions;
import com.querydsl.jpa.impl.JPAQueryFactory;
import lombok.RequiredArgsConstructor;
import site.yongdonfarm.loan.entity.LoanStatus;
import site.yongdonfarm.parent.dto.response.ParentChildDetailResponse;
import site.yongdonfarm.parent.dto.response.ParentChildInfoResponse;
import site.yongdonfarm.quest.entity.QuestStatus;

import java.util.List;
import java.util.Optional;

import static site.yongdonfarm.loan.entity.QChildLoan.childLoan;
import static site.yongdonfarm.quest.entity.QChildQuest.childQuest;
import static site.yongdonfarm.user.entity.QChild.child;
import static site.yongdonfarm.user.entity.QUser.user;

@RequiredArgsConstructor
public class ChildRepositoryImpl implements ChildRepositoryCustom {
    private final JPAQueryFactory queryFactory;

    @Override
    public List<ParentChildInfoResponse> findChildInfosByParentId(Long parentId) {
        return queryFactory
                .select(Projections.constructor(
                        ParentChildInfoResponse.class,
                        child.id,
                        user.email,
                        user.profileImageUrl
                ))
                .from(child)
                .join(child.childUser, user)
                .where(child.parent.id.eq(parentId))
                .orderBy(child.id.asc())
                .fetch()
                .stream()
                .map(childInfo -> new ParentChildInfoResponse(
                        childInfo.childId(),
                        extractNickname(childInfo.nickname()),
                        childInfo.profileImageUrl()
                ))
                .toList();
    }

    @Override
    public Optional<ParentChildDetailResponse> findParentChildDetailByChildId(Long childId) {
        ParentChildDetailResponse result = queryFactory
                .select(Projections.constructor(
                        ParentChildDetailResponse.class,
                        user.email,
                        child.amount,
                        JPAExpressions
                                .select(
                                        Expressions.numberTemplate(
                                                Long.class,
                                                "coalesce(sum({0}), 0)",
                                                childLoan.remainingAmount
                                        )
                                )
                                .from(childLoan)
                                .where(
                                        childLoan.child.id.eq(childId),
                                        childLoan.status.eq(LoanStatus.ACTIVE)
                                ),
                        child.creditScore,
                        JPAExpressions
                                .select(childLoan.count().intValue())
                                .from(childLoan)
                                .where(
                                        childLoan.child.id.eq(childId),
                                        childLoan.status.eq(LoanStatus.WAIT)
                                ),
                        JPAExpressions
                                .select(childQuest.count().intValue())
                                .from(childQuest)
                                .where(
                                        childQuest.child.id.eq(childId),
                                        childQuest.status.eq(QuestStatus.REQUEST)
                                )
                ))
                .from(child)
                .join(child.childUser, user)
                .where(child.id.eq(childId))
                .fetchOne();

        if (result == null) {
            return Optional.empty();
        }

        return Optional.of(new ParentChildDetailResponse(
                extractNickname(result.childName()),
                result.amount(),
                result.totalLoan(),
                result.creditScore(),
                result.waitLoanCount(),
                result.waitQuestCount()
        ));
    }


    private String extractNickname(String email) {
        return email.substring(0, email.indexOf("@"));
    }
}
