package site.yongdonfarm.user.repository;

import site.yongdonfarm.parent.dto.response.ParentChildInfoResponse;

import java.util.List;

public interface ChildRepositoryCustom {
    List<ParentChildInfoResponse> findChildInfosByParentId(Long parentId);
}
