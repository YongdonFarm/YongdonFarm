package site.yongdonfarm.parent.dto.response;

public record ParentChildInfoResponse(
        Long childId,
        String nickname,
        String profileImageUrl
) {
}
