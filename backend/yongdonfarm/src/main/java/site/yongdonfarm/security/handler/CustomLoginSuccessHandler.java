package site.yongdonfarm.security.handler;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.web.authentication.AuthenticationSuccessHandler;
import org.springframework.stereotype.Component;
import site.yongdonfarm.security.jwt.TokenProvider;
import site.yongdonfarm.security.oauth2.CustomOAuth2User;
import site.yongdonfarm.security.service.RefreshTokenService;
import site.yongdonfarm.security.util.CookieUtil;
import site.yongdonfarm.user.entity.Role;
import site.yongdonfarm.user.entity.User;
import site.yongdonfarm.user.service.UserService;

import java.io.IOException;

@Component
@RequiredArgsConstructor
public class CustomLoginSuccessHandler implements AuthenticationSuccessHandler {
    private final UserService userService;
    private final RefreshTokenService refreshTokenService;
    private final TokenProvider tokenProvider;
    private final CookieUtil cookieUtil;

    @Value("${direct.guest}")
    private String guestRedirectUrl;
    @Value("${direct.child}")
    private String childRedirectUrl;
    @Value("${direct.parent}")
    private String parentRedirectUrl;

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication) throws IOException, ServletException {
        CustomOAuth2User customOAuth2User = (CustomOAuth2User) authentication.getPrincipal();

        String socialId = customOAuth2User.getSocialId();
        String email = customOAuth2User.getEmail();
        String profileImageUrl = customOAuth2User.getProfileImageUrl();
        String nickname = customOAuth2User.getNickname();

        User user = userService.findOrCreateBySocialId(socialId, email, nickname, profileImageUrl);

        String accessToken = tokenProvider.generateAccessToken(user.getId(), user.getUserKey(), user.getRole());
        String refreshToken = refreshTokenService.issue(user);

        cookieUtil.addRefreshTokenCookie(response, refreshToken);
        cookieUtil.addAccessTokenCookie(response, accessToken);

        String redirectUrl = getRedirectUrl(user.getRole());
        response.sendRedirect(redirectUrl);
    }

    private String getRedirectUrl(Role role) {
        switch (role) {
            case ROLE_CHILD:
                return childRedirectUrl;
            case ROLE_PARENT:
                return parentRedirectUrl;
            default:
                return guestRedirectUrl;
        }
    }
}
