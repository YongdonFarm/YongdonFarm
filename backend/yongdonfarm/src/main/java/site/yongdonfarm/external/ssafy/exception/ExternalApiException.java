package site.yongdonfarm.external.ssafy.exception;

import lombok.Getter;

@Getter
public class ExternalApiException extends RuntimeException {
    private final String apiName;
    private final String responseCode;
    private final String responseMessage;

    public ExternalApiException(String apiName, String responseCode, String responseMessage) {
        super(String.format("[External API Error] api=%s, code=%s, message=%s",
                apiName, responseCode, responseMessage));
        this.apiName = apiName;
        this.responseCode = responseCode;
        this.responseMessage = responseMessage;
    }

    public ExternalApiException(String apiName, SsafyExternalErrorCode errorCode) {
        this(apiName, errorCode.getCode(), errorCode.getMessage());
    }
}
