package site.yongdonfarm.ai.stream;

import lombok.RequiredArgsConstructor;
import site.yongdonfarm.ai.config.OpenAiPromptProperties;

@RequiredArgsConstructor
public class AiPromptBuilder {

    private final OpenAiPromptProperties openAiPromptProperties;

    public String build(String transactionHistoryText) {
        return openAiPromptProperties.prompt().formatted(transactionHistoryText);
    }
}
