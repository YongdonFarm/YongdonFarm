package site.yongdonfarm.user.repository;

import site.yongdonfarm.parent.dto.response.ParentChildDetailResponse;
import site.yongdonfarm.parent.dto.response.ParentChildInfoResponse;

import java.util.List;
import java.util.Optional;

public interface ChildRepositoryCustom {
    List<ParentChildInfoResponse> findChildInfosByParentId(Long parentId);
    Optional<ParentChildDetailResponse> findParentChildDetailByChildId(Long childId);
}
