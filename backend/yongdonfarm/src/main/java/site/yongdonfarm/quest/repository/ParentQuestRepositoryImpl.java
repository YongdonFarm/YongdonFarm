package site.yongdonfarm.quest.repository;

import com.querydsl.core.types.dsl.BooleanExpression;
import com.querydsl.core.types.Projections;
import com.querydsl.jpa.impl.JPAQueryFactory;
import lombok.RequiredArgsConstructor;
import site.yongdonfarm.quest.dto.response.QuestItemResponse;

import java.util.List;

import static site.yongdonfarm.quest.entity.QParentQuest.parentQuest;

@RequiredArgsConstructor
public class ParentQuestRepositoryImpl implements ParentQuestRepositoryCustom {

    private final JPAQueryFactory queryFactory;

    @Override
    public List<QuestItemResponse> findQuestItems(Long parentId, String category) {
        return queryFactory
                .select(Projections.constructor(
                        QuestItemResponse.class,
                        parentQuest.id,
                        parentQuest.name,
                        parentQuest.content,
                        parentQuest.reward
                ))
                .from(parentQuest)
                .where(
                        parentQuest.parentId.eq(parentId),
                        categoryEq(category)
                )
                .fetch();
    }

    private BooleanExpression categoryEq(String category) {
        return category == null ? null : parentQuest.category.eq(category);
    }
}