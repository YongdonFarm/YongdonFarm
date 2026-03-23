package site.yongdonfarm.user.dto.response;

import site.yongdonfarm.ai.domain.AiChatStatus;

import java.time.LocalDateTime;

public record ChildMainResponse(
        String nickname,
        String accountNumber,
        Long demandDepositAmount,
        Long loanAmount,
        Integer creditScore,
        String aiChat,
        LocalDateTime aiChatGeneratedAt,
        AiChatStatus aiChatStatus,
        boolean shouldConnectSse
) {
}
