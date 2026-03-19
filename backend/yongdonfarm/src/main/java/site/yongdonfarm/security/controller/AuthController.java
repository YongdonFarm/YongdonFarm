package site.yongdonfarm.security.controller;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;
import site.yongdonfarm.security.service.AuthService;

@RestController
@RequiredArgsConstructor
@RequestMapping("/users")
public class AuthController {
    private final AuthService authService;

    @PostMapping("/reissue")
    public ResponseBody<Void> reissue(HttpServletRequest request, HttpServletResponse response) {
        authService.reissue(request, response);
        return ResponseBody.success(null);
    }

    @PostMapping("/logout")
    public ResponseBody<Void> logout(
            @AuthenticationPrincipal AuthenticatedUser user,
            HttpServletRequest request,
            HttpServletResponse response) {
        authService.logout(user.userId(), request, response);
        return ResponseBody.success(null);
    }
}
