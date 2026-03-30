package site.yongdonfarm.external.ssafy.config;


import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Configuration;

@Configuration
@EnableConfigurationProperties(SsafyBankProperties.class)
public class SsafyBankConfig {
}
