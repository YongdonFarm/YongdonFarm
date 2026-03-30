package site.yongdonfarm.ai.repository;


import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.core.script.DefaultRedisScript;
import org.springframework.stereotype.Component;
import site.yongdonfarm.ai.sse.event.AiChatCache;
import site.yongdonfarm.ai.repository.support.AiChatCacheKey;
import site.yongdonfarm.ai.repository.support.AiChatLockKey;
import site.yongdonfarm.ai.repository.support.AiChatLockToken;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;

import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.TimeUnit;

@Component
@RequiredArgsConstructor
@Slf4j
public class AiChatCacheRepository {

    private static final Duration LOCK_TTL = Duration.ofMinutes(3);

    private static final String RELEASE_LOCK_SCRIPT_TEXT =
            "if redis.call('get', KEYS[1]) == ARGV[1] then " +
                    "    return redis.call('del', KEYS[1]) " +
                    "else " +
                    "    return 0 " +
                    "end";

    private final RedisTemplate<String, String> redisTemplate;
    private final ObjectMapper objectMapper;

    private final DefaultRedisScript<Long> releaseLockScript =
            new DefaultRedisScript<>(RELEASE_LOCK_SCRIPT_TEXT, Long.class);

    public Optional<AiChatCache> findTodayCache(Long userId) {
        AiChatCacheKey cacheKey = AiChatCacheKey.today(userId);

        String raw;
        try {
            raw = redisTemplate.opsForValue().get(cacheKey.value());
        } catch (Exception exception) {
            log.warn("Redis 조회 실패 - userId: {}", userId, exception);
            return Optional.empty();
        }

        if (raw == null) {
            return Optional.empty();
        }

        try {
            return Optional.of(objectMapper.readValue(raw, AiChatCache.class));
        } catch (JsonProcessingException exception) {
            log.error("AI 채팅 캐시 역직렬화 실패 - userId: {}", userId, exception);
            return Optional.empty();
        }
    }

    public void save(Long userId, AiChatCache cache) {
        AiChatCacheKey cacheKey = AiChatCacheKey.today(userId);

        try {
            String raw = objectMapper.writeValueAsString(cache);
            redisTemplate.opsForValue().set(
                    cacheKey.value(),
                    raw,
                    secondsUntilTomorrowMidnight(),
                    TimeUnit.SECONDS
            );
        } catch (Exception exception) {
            log.error("AI 채팅 캐시 저장 실패 - userId: {}", userId, exception);
            throw new GlobalException(ErrorCode.AI_CHAT_CACHE_SAVE_FAILED);
        }
    }

    public Optional<AiChatLockToken> tryAcquireTodayLock(Long userId) {
        AiChatLockKey lockKey = AiChatLockKey.today(userId);
        AiChatLockToken token = AiChatLockToken.create();

        Boolean acquired = redisTemplate.opsForValue().setIfAbsent(
                lockKey.value(),
                token.value(),
                LOCK_TTL
        );

        return Boolean.TRUE.equals(acquired) ? Optional.of(token) : Optional.empty();
    }

    public void releaseTodayLock(Long userId, AiChatLockToken token) {
        AiChatLockKey lockKey = AiChatLockKey.today(userId);

        redisTemplate.execute(
                releaseLockScript,
                List.of(lockKey.value()),
                token.value()
        );
    }

    public void deleteTodayCache(Long userId) {
        AiChatCacheKey cacheKey = AiChatCacheKey.today(userId);
        redisTemplate.delete(cacheKey.value());
    }

    public void deleteTodayCacheAndLock(Long userId) {
        AiChatCacheKey cacheKey = AiChatCacheKey.today(userId);
        AiChatLockKey lockKey = AiChatLockKey.today(userId);

        redisTemplate.delete(List.of(cacheKey.value(), lockKey.value()));
    }

    private long secondsUntilTomorrowMidnight() {
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime tomorrowMidnight = LocalDate.now().plusDays(1).atStartOfDay();
        return ChronoUnit.SECONDS.between(now, tomorrowMidnight);
    }
}
