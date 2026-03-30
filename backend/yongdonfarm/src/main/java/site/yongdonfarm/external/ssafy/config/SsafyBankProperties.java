package site.yongdonfarm.external.ssafy.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "ssafy")
public record SsafyBankProperties(
        String apiKey,
        String baseUrl,
        String institutionCode,
        String fintechAppNo,
        String demandDepositUniqueNo
) {
}
