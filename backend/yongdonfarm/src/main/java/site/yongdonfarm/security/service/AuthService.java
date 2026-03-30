package site.yongdonfarm.security.service;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.common.util.HashUtil;
import site.yongdonfarm.security.dto.response.RefreshTokenValueResponse;
import site.yongdonfarm.security.jwt.TokenProvider;
import site.yongdonfarm.security.util.CookieUtil;
import site.yongdonfarm.security.util.RefreshTokenUtil;
import site.yongdonfarm.user.entity.User;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final CookieUtil cookieUtil;
    private final TokenProvider tokenProvider;
    private final RefreshTokenUtil refreshTokenUtil;

    public void reissue(HttpServletRequest request, HttpServletResponse response) {
        String oldRefreshToken = extractRefreshToken(request);

        try {
            RefreshTokenValueResponse value = getRefreshTokenValue(oldRefreshToken);
            rotateRefreshToken(oldRefreshToken, value, response);
            issueAccessToken(value, response);
        } catch (GlobalException e) {
            clearAuthCookies(response);
            throw e;
        }
    }

    public void logout(Long userId, HttpServletRequest request, HttpServletResponse response) {
        deleteRefreshTokenIfExists(request);
        clearAuthCookies(response);
    }

    public void reissueAfterRoleChange(
            User user,
            HttpServletRequest request,
            HttpServletResponse response
    ) {
        deleteRefreshTokenIfExists(request);

        String accessToken = tokenProvider.generateAccessToken(
                user.getId(),
                user.getUserKey(),
                user.getRole()
        );

        String refreshToken = UUID.randomUUID().toString();
        refreshTokenUtil.save(
                user.getId(),
                user.getUserKey(),
                user.getRole(),
                HashUtil.sha256(refreshToken)
        );

        cookieUtil.addAccessTokenCookie(response, accessToken);
        cookieUtil.addRefreshTokenCookie(response, refreshToken);
    }

    private String extractRefreshToken(HttpServletRequest request) {
        String refreshToken = cookieUtil.getRefreshTokenFromCookie(request);
        if (refreshToken == null) {
            throw new GlobalException(ErrorCode.REFRESH_TOKEN_EXPIRED);
        }
        return refreshToken;
    }

    private RefreshTokenValueResponse getRefreshTokenValue(String refreshToken) {
        return refreshTokenUtil.findValue(HashUtil.sha256(refreshToken))
                .orElseThrow(() -> new GlobalException(ErrorCode.REFRESH_TOKEN_EXPIRED));
    }

    private void rotateRefreshToken(
            String oldRefreshToken,
            RefreshTokenValueResponse value,
            HttpServletResponse response
    ) {
        refreshTokenUtil.delete(HashUtil.sha256(oldRefreshToken));

        String newRefreshToken = UUID.randomUUID().toString();
        refreshTokenUtil.save(
                value.userId(),
                value.userKey(),
                value.role(),
                HashUtil.sha256(newRefreshToken)
        );
        cookieUtil.addRefreshTokenCookie(response, newRefreshToken);
    }

    private void issueAccessToken(RefreshTokenValueResponse value, HttpServletResponse response) {
        String newAccessToken = tokenProvider.generateAccessToken(value.userId(), value.userKey(), value.role());
        cookieUtil.addAccessTokenCookie(response, newAccessToken);
    }

    private void deleteRefreshTokenIfExists(HttpServletRequest request) {
        String refreshToken = cookieUtil.getRefreshTokenFromCookie(request);
        if (refreshToken != null) {
            refreshTokenUtil.delete(HashUtil.sha256(refreshToken));
        }
    }

    private void clearAuthCookies(HttpServletResponse response) {
        cookieUtil.clearRefreshTokenCookie(response);
        cookieUtil.clearAccessTokenCookie(response);
    }
}
