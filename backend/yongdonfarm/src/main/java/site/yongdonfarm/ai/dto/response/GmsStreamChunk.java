package site.yongdonfarm.ai.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.List;

public record GmsStreamChunk(
        List<Choice> choices
) {
    public record Choice(
            Integer index,
            Delta delta,
            @JsonProperty("finish_reason")
            String finishReason
    ){}
    public record Delta(
            String role,
            String content
    ){}
}
