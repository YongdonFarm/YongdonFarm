package site.yongdonfarm.quest.repository;

import com.querydsl.jpa.impl.JPAQueryFactory;
import lombok.RequiredArgsConstructor;
import site.yongdonfarm.quest.entity.ChildQuest;
import site.yongdonfarm.quest.entity.QuestStatus;

import java.util.List;

import static site.yongdonfarm.quest.entity.QChildQuest.childQuest;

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
}
