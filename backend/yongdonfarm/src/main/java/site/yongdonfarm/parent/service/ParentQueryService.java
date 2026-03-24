package site.yongdonfarm.parent.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.parent.dto.response.ParentChildDetailResponse;
import site.yongdonfarm.parent.dto.response.ParentChildInfoResponse;
import site.yongdonfarm.parent.dto.response.ParentMeResponse;
import site.yongdonfarm.user.entity.User;
import site.yongdonfarm.user.reader.UserReader;
import site.yongdonfarm.user.repository.ChildRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ParentQueryService {
    private final UserReader userReader;
    private final ChildRepository childRepository;

    public ParentMeResponse getParentMe(Long userId) {
        User parent = userReader.read(userId);
        List<ParentChildInfoResponse> children = childRepository.findChildInfosByParentId(userId);

        return new ParentMeResponse(
                extractNickname(parent.getEmail()),
                parent.getProfileImageUrl(),
                children
        );
    }

    public ParentChildDetailResponse getParentChildDetail(Long parentId, Long childId) {
        validateParentChild(parentId, childId);

        return childRepository.findParentChildDetailByChildId(childId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_NOT_FOUND));
    }

    private void validateParentChild(Long parentId, Long childId) {
        if (!childRepository.existsByIdAndParent_Id(childId, parentId)) {
            throw new GlobalException(ErrorCode.CHILD_NOT_FOUND);
        }
    }

    private String extractNickname(String email) {
        return email.substring(0, email.indexOf("@"));
    }
}
