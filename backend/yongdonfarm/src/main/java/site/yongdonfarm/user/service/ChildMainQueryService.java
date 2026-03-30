package site.yongdonfarm.user.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.ai.domain.AiChatStatus;
import site.yongdonfarm.ai.repository.AiChatCacheRepository;
import site.yongdonfarm.ai.repository.support.AiChatLockToken;
import site.yongdonfarm.ai.sse.event.AiChatCache;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.demand_deposit.dto.DemandDepositInfo;
import site.yongdonfarm.demand_deposit.reader.DemandDepositReader;
import site.yongdonfarm.loan.reader.ChildLoanReader;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;
import site.yongdonfarm.user.dto.response.ChildMainResponse;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.entity.User;
import site.yongdonfarm.user.reader.ChildReader;
import site.yongdonfarm.user.reader.UserReader;

import java.time.LocalDateTime;
import java.util.Optional;


@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ChildMainQueryService {

    private final ChildReader childReader;
    private final UserReader userReader;
    private final DemandDepositReader demandDepositReader;
    private final ChildLoanReader childLoanReader;
    private final AiChatCacheRepository aiChatCacheRepository;

    public ChildMainResponse getMain(AuthenticatedUser authenticatedUser) {
        Long userId = authenticatedUser.userId();
        User user = userReader.read(userId);
        Child child = childReader.read(userId);

        if (child.getParent() == null) {
            throw new GlobalException(ErrorCode.PARENT_NOT_FOUND);
        }

        DemandDepositInfo demandDepositInfo = demandDepositReader.read(user.getUserKey());
        Long loanAmount = childLoanReader.getTotalRemainingAmount(userId);

        Optional<AiChatCache> cached = aiChatCacheRepository.findTodayCache(userId);

        AiChatStatus aiChatStatus = resolveStatus(userId, cached);
        boolean shouldConnectSse = aiChatStatus != AiChatStatus.READY;

        String aiChat = cached.map(AiChatCache::fullContent)
                .orElse(null);

        LocalDateTime aiChatGeneratedAt = cached.map(AiChatCache::generatedAt)
                .orElse(null);

        return new ChildMainResponse(
                user.getNickname(),
                demandDepositInfo.accountNumber(),
                demandDepositInfo.demandDepositAmount(),
                loanAmount,
                child.getCreditScore(),
                aiChat,
                aiChatGeneratedAt,
                aiChatStatus,
                shouldConnectSse
        );
    }

    private AiChatStatus resolveStatus(Long userId, Optional<AiChatCache> cached) {
        if (cached.isPresent()) {
            return AiChatStatus.READY;
        }

        Optional<AiChatLockToken> lockToken = aiChatCacheRepository.tryAcquireTodayLock(userId);

        if (lockToken.isPresent()) {
            aiChatCacheRepository.releaseTodayLock(userId, lockToken.get());
            return AiChatStatus.PENDING;
        }

        return AiChatStatus.GENERATING;
    }
}
