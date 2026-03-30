package site.yongdonfarm.ai.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "spring.ai.openai")
public record OpenAiPromptProperties(
        String prompt
) {
}
