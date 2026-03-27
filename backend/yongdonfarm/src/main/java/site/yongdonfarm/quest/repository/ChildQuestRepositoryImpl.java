package site.yongdonfarm.quest.repository;

import com.querydsl.jpa.impl.JPAQueryFactory;
import lombok.RequiredArgsConstructor;
import site.yongdonfarm.quest.entity.ChildQuest;
import site.yongdonfarm.quest.entity.QuestStatus;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

import static site.yongdonfarm.quest.entity.QChildQuest.childQuest;
import static site.yongdonfarm.user.entity.QChild.child;

@RequiredArgsConstructor
public class ChildQuestRepositoryImpl implements ChildQuestRepositoryCustom {

    private final JPAQueryFactory queryFactory;

    @Override
    public List<ChildQuest> findByChildIdAndStatus(Long childId, QuestStatus status) {
        return queryFactory
                .selectFrom(childQuest)
                .where(
                        childQuest.child.id.eq(childId),
                        childQuest.status.eq(status)
                )
                .orderBy(
                        childQuest.completeTime.desc().nullsLast(),
                        childQuest.id.desc()
                )
                .fetch();
    }

    @Override
    public Optional<ChildQuest> findRequestQuestDetailById(Long childQuestId) {
        return Optional.ofNullable(
                queryFactory
                        .selectFrom(childQuest)
                        .join(childQuest.child, child).fetchJoin()
                        .where(
                                childQuest.id.eq(childQuestId),
                                childQuest.status.eq(QuestStatus.REQUEST)
                        )
                        .fetchOne()
        );
    }

    @Override
    public BigDecimal findAverageReviewScoreByChildId(Long childId) {
        Double averageReviewScore = queryFactory
                .select(childQuest.review.avg())
                .from(childQuest)
                .where(
                        childQuest.child.id.eq(childId),
                        childQuest.status.eq(QuestStatus.COMPLETE),
                        childQuest.review.isNotNull()
                )
                .fetchOne();

        if (averageReviewScore == null) {
            return BigDecimal.ZERO;
        }

        return BigDecimal.valueOf(averageReviewScore);
    }
}
