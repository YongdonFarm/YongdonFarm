package site.yongdonfarm.user.repository;

import com.querydsl.core.types.Projections;
import com.querydsl.jpa.impl.JPAQueryFactory;
import lombok.RequiredArgsConstructor;
import site.yongdonfarm.parent.dto.response.ParentChildInfoResponse;

import java.util.List;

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

    private String extractNickname(String email) {
        return email.substring(0, email.indexOf("@"));
    }
}
