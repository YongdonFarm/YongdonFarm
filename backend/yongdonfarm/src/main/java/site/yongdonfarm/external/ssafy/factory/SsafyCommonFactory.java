package site.yongdonfarm.external.ssafy.factory;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import site.yongdonfarm.external.ssafy.config.SsafyBankProperties;
import site.yongdonfarm.external.ssafy.dto.request.SsafyApiHeaderRequest;
import site.yongdonfarm.external.ssafy.util.UniqueNoGenerator;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Component
@RequiredArgsConstructor
public class SsafyHeaderFactory {
    private final SsafyBankProperties properties;

    private static final DateTimeFormatter DATE_FORMAT =
            DateTimeFormatter.ofPattern("yyyyMMdd");
    private static final DateTimeFormatter TIME_FORMAT =
            DateTimeFormatter.ofPattern("HHmmss");

    public SsafyApiHeaderRequest create(String apiName, String userKey) {
        return createInternal(apiName, userKey);
    }

    public SsafyApiHeaderRequest create(String apiName) {
        return createInternal(apiName, null);
    }

    private SsafyApiHeaderRequest createInternal(String apiName, String userKey) {
        LocalDateTime now = LocalDateTime.now();

        return new SsafyApiHeaderRequest(
                apiName,
                now.toLocalDate().format(DATE_FORMAT),
                now.toLocalTime().format(TIME_FORMAT),
                properties.institutionCode(),
                properties.fintechAppNo(),
                apiName,
                UniqueNoGenerator.generate(),
                properties.apiKey(),
                userKey
        );
    }
}
