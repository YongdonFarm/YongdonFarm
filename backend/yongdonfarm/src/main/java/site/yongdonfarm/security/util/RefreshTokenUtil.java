package site.yongdonfarm.security.util;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Component;
import site.yongdonfarm.security.dto.response.RefreshTokenValueResponse;
import site.yongdonfarm.user.entity.Role;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;

import java.time.Duration;
import java.util.Optional;

@Component
@RequiredArgsConstructor
public class RefreshTokenUtil {
    private final StringRedisTemplate redis;
    private final ObjectMapper objectMapper;
    private static final String REFRESH_TOKEN_PREFIX = "RT:";

    @Value("${spring.jwt.refresh-token-ttl}")
    private Duration refreshTokenTtl;

    private String buildKey(String tokenHash) {
        return REFRESH_TOKEN_PREFIX + tokenHash;
    }

    public void save(Long userId, String userKey, Role role, String tokenHash) {
        String key = buildKey(tokenHash);
        String json = writeJson(RefreshTokenValueResponse.builder()
                .userId(userId)
                .userKey(userKey)
                .role(role)
                .build());
        redis.opsForValue().set(key, json, refreshTokenTtl);
    }

    public Optional<RefreshTokenValueResponse> findValue(String tokenHash) {
        String key = buildKey(tokenHash);
        String value = redis.opsForValue().get(key);
        if (value == null || value.isEmpty()) {
            return Optional.empty();
        }
        try {
            return Optional.of(objectMapper.readValue(value, RefreshTokenValueResponse.class));
        } catch (JsonProcessingException e) {
            return Optional.empty();
        }
    }

    public void delete(String tokenHash) {
        redis.delete(buildKey(tokenHash));
    }

    private String writeJson(RefreshTokenValueResponse value) {
        try {
            return objectMapper.writeValueAsString(value);
        } catch (JsonProcessingException e) {
            throw new IllegalStateException(e);
        }
    }
}
