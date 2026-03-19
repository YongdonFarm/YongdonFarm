package site.yongdonfarm.ai.dto.response;

import com.fasterxml.jackson.annotation.JsonProperty;

import java.util.List;

public record GmsResponse(
        String id,
        @JsonProperty("object")
        String responseType,
        Long created,
        String model,
        List<Choice> choices
) {
    public record Choice(
            Integer index,
            Message message,
            @JsonProperty("finish_reason")
            String finishReason
    ){}
    public record Message(
            String role,
            String content
    ){}
}
