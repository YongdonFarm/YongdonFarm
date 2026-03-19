package site.yongdonfarm.external.ssafy.factory;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import site.yongdonfarm.external.ssafy.config.SsafyBankProperties;
import site.yongdonfarm.external.ssafy.constant.SsafyApiSpec;
import site.yongdonfarm.external.ssafy.dto.request.SsafyHeaderRequest;
import site.yongdonfarm.external.ssafy.dto.request.SsafyAuthRequest;
import site.yongdonfarm.external.ssafy.util.UniqueNoGenerator;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Component
@RequiredArgsConstructor
public class SsafyCommonFactory {
    private final SsafyBankProperties properties;

    private static final DateTimeFormatter DATE_FORMAT =
            DateTimeFormatter.ofPattern("yyyyMMdd");
    private static final DateTimeFormatter TIME_FORMAT =
            DateTimeFormatter.ofPattern("HHmmss");

    public SsafyHeaderRequest create(SsafyApiSpec apiSpec, String userKey) {
        return createInternal(apiSpec, userKey);
    }

    public SsafyHeaderRequest create(SsafyApiSpec apiSpec) {
        return createInternal(apiSpec, null);
    }

    private SsafyHeaderRequest createInternal(SsafyApiSpec apiSpec, String userKey) {
        LocalDateTime now = LocalDateTime.now();

        return new SsafyHeaderRequest(
                apiSpec.getApiName(),
                now.toLocalDate().format(DATE_FORMAT),
                now.toLocalTime().format(TIME_FORMAT),
                properties.institutionCode(),
                properties.fintechAppNo(),
                apiSpec.getApiName(),
                UniqueNoGenerator.generate(),
                properties.apiKey(),
                userKey
        );
    }

    public SsafyAuthRequest createAuthRequest(String userEmail) {
        return new SsafyAuthRequest(
                userEmail,
                properties.apiKey()
        );
    }
}
