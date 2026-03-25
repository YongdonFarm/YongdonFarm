package site.yongdonfarm.quest.repository;

import com.querydsl.core.types.Projections;
import com.querydsl.core.types.dsl.BooleanExpression;
import com.querydsl.jpa.impl.JPAQueryFactory;
import lombok.RequiredArgsConstructor;
import site.yongdonfarm.quest.dto.response.ChildQuestItemResponse;
import site.yongdonfarm.quest.dto.response.PublishedQuestItemResponse;
import site.yongdonfarm.quest.dto.response.RequestQuestItemResponse;
import site.yongdonfarm.quest.entity.QuestStatus;

import java.util.List;

import static site.yongdonfarm.quest.entity.QChildQuest.childQuest;

@RequiredArgsConstructor
public class ChildQuestRepositoryImpl implements ChildQuestRepositoryCustom {

    private final JPAQueryFactory queryFactory;

    @Override
    public List<ChildQuestItemResponse> findQuestItemsByChildIdAndStatus(Long childId, QuestStatus status) {
        return queryFactory
                .select(Projections.constructor(
                        ChildQuestItemResponse.class,
                        childQuest.questId,
                        childQuest.title,
                        childQuest.content,
                        childQuest.category,
                        childQuest.reward
                ))
                .from(childQuest)
                .where(
                        childQuest.child.id.eq(childId),
                        childQuest.status.eq(status)
                )
                .orderBy(childQuest.id.desc())
                .fetch();
    }

    @Override
    public List<PublishedQuestItemResponse> findPublishedQuestItems(Long childId, String category, QuestStatus status) {
        return queryFactory
                .select(Projections.constructor(
                        PublishedQuestItemResponse.class,
                        childQuest.questId,
                        childQuest.title,
                        childQuest.content,
                        childQuest.reward
                ))
                .from(childQuest)
                .where(
                        childQuest.child.id.eq(childId),
                        childQuest.status.eq(status),
                        categoryEq(category)
                )
                .fetch();
    }

    @Override
    public List<RequestQuestItemResponse> findRequestQuestItems(Long childId, String category, QuestStatus status) {
        return queryFactory
                .select(Projections.constructor(
                        RequestQuestItemResponse.class,
                        childQuest.questId,
                        childQuest.title,
                        childQuest.content,
                        childQuest.reward,
                        childQuest.completeTime
                ))
                .from(childQuest)
                .where(
                        childQuest.child.id.eq(childId),
                        childQuest.status.eq(status),
                        categoryEq(category)
                )
                .fetch();
    }

    private BooleanExpression categoryEq(String category) {
        return category == null ? null : childQuest.category.eq(category);
    }
}