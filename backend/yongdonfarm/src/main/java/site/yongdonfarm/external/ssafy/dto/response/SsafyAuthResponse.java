package site.yongdonfarm.external.ssafy.dto.response;

public record SsafyAuthResponse(
        String userId,
        String userName,
        String institutionCode,
        String userKey,
        String created,
        String modified
) {
}
