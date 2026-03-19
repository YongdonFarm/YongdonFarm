package site.yongdonfarm.ai.dto.request;

import java.util.List;

public record GmsRequest(
        String model,
        List<Message> messages
) {
    public record Message(
            String role,
            String content
    ){
    }
}
