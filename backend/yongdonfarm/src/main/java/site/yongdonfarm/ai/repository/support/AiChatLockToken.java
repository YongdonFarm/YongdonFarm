package site.yongdonfarm.ai.repository.support;

import java.util.UUID;

public record AiChatLockToken(String value) {

    public static AiChatLockToken create() {
        return new AiChatLockToken(UUID.randomUUID().toString());
    }
}
