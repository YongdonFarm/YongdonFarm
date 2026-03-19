package site.yongdonfarm.ai.dto.response;

import java.util.List;

public record GmsResponse(
        String id,
        String object,
        Long created,
        String model,
        List<Choice> choices
) {
    public record Choice(
            Integer index,
            Message message,
            String finish_reason
    ){}
    public record Message(
            String role,
            String content
    ){}
}
