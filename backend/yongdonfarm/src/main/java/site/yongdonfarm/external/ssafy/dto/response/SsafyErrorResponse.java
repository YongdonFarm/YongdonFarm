package site.yongdonfarm.external.ssafy.dto.response;

public record SsafyErrorResponse(
        String responseCode,
        String responseMessage
) {
}
