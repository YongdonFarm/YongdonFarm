package site.yongdonfarm.parent.dto.response;

import java.util.List;

public record ParentMeResponse(
        String nickname,
        String profileImageUrl,
        List<ParentChildInfoResponse> children
) {
}
