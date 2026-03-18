package site.yongdonfarm.external.ssafy.factory;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import site.yongdonfarm.external.ssafy.config.SsafyBankProperties;
import site.yongdonfarm.external.ssafy.dto.SsafyApiHeader;
import site.yongdonfarm.external.ssafy.util.UniqueNoGenerator;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;

@Component
@RequiredArgsConstructor
public class SsafyHeaderFactory {
    private final SsafyBankProperties properties;

    private static final DateTimeFormatter DATE_FORMAT =
            DateTimeFormatter.ofPattern("yyyyMMdd");
    private static final DateTimeFormatter TIME_FORMAT =
            DateTimeFormatter.ofPattern("HHmmss");

    public SsafyApiHeader create(String apiName, String userKey) {
        return new SsafyApiHeader(
                apiName,
                LocalDate.now().format(DATE_FORMAT),
                LocalTime.now().format(TIME_FORMAT),
                properties.institutionCode(),
                properties.fintechAppNo(),
                apiName,
                UniqueNoGenerator.generate(),
                properties.apiKey(),
                userKey
        );
    }
}
