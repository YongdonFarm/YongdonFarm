package site.yongdonfarm.external.ssafy.validator;

import org.springframework.stereotype.Component;
import site.yongdonfarm.external.ssafy.exception.ExternalApiException;
import site.yongdonfarm.external.ssafy.dto.response.SsafyHeaderResponse;

@Component
public class SsafyResponseValidator {

    private static final String SUCCESS_CODE = "H0000";

    public void validate(SsafyHeaderResponse header) {
        if (header == null) {
            throw new ExternalApiException(
                    "UNKNOWN",
                    "NULL_HEADER",
                    "SSAFY 응답 Header가 없습니다."
            );
        }

        if (!SUCCESS_CODE.equals(header.responseCode())) {
            throw new ExternalApiException(
                    header.apiName(),
                    header.responseCode(),
                    header.responseMessage()
            );
        }
    }
}
