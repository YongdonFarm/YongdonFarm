package site.yongdonfarm.security.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import site.yongdonfarm.common.util.HashUtil;
import site.yongdonfarm.security.util.RefreshTokenUtil;
import site.yongdonfarm.user.entity.User;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class RefreshTokenService {
    private final RefreshTokenUtil refreshTokenUtil;

    public String issue(User user) {
        String token = UUID.randomUUID().toString();
        String refreshToken = HashUtil.sha256(token);

        refreshTokenUtil.save(
                user.getId(),
                user.getUserKey(),
                user.getRole(),
                refreshToken
        );

        return token;
    }
}
