package site.yongdonfarm.common.config;

import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Configuration;
import site.yongdonfarm.ai.config.OpenAiPromptProperties;

@Configuration
@EnableConfigurationProperties({OpenAiPromptProperties.class})
public class PropertiesConfig {
}
