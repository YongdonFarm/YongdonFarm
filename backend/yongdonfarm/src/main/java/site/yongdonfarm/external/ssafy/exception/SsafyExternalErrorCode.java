package site.yongdonfarm.external.ssafy.exception;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum SsafyExternalErrorCode {
    EMPTY_RESPONSE("EMPTY_RESPONSE", "SSAFY API 응답 바디가 비어 있습니다."),
    CLIENT_ERROR("CLIENT_ERROR", "SSAFY API 호출 중 통신 오류가 발생했습니다."),
    HTTP_ERROR("HTTP_ERROR", "SSAFY API 호출 중 HTTP 오류가 발생했습니다.");

    private final String code;
    private final String message;
}
