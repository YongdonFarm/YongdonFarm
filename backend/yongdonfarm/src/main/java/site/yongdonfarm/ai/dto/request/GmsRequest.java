package site.yongdonfarm.ai.dto.request;

import com.fasterxml.jackson.annotation.JsonInclude;

import java.util.List;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record GmsRequest(
        String model,
        List<Message> messages,
        Boolean stream
) {
    public record Message(
            String role,
            String content
    ){
    }
}
