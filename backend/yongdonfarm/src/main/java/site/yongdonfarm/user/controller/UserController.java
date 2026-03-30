package site.yongdonfarm.user.controller;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;
import site.yongdonfarm.security.service.AuthService;
import site.yongdonfarm.user.dto.request.ConnectParentByEmailRequest;
import site.yongdonfarm.user.dto.request.PinNumberRequest;
import site.yongdonfarm.user.dto.request.UpdateUserRoleRequest;
import site.yongdonfarm.user.entity.User;
import site.yongdonfarm.user.service.UserService;

@RestController
@RequiredArgsConstructor
@RequestMapping("/users")
public class UserController {
    private final UserService userService;
    private final AuthService authService;

    @PostMapping("/role")
    public ResponseBody<Void> updateRole(
            @AuthenticationPrincipal AuthenticatedUser user,
            @RequestBody @Valid UpdateUserRoleRequest request,
            HttpServletRequest httpRequest,
            HttpServletResponse response
    ) {
        User updatedUser = userService.updateRole(
                user.userId(),
                request.role()
        );

        authService.reissueAfterRoleChange(
                updatedUser,
                httpRequest,
                response
        );

        return ResponseBody.success(null);
    }

    @PostMapping("/parent-email")
    public ResponseBody<Void> connectParentByEmail(
            @AuthenticationPrincipal AuthenticatedUser user,
            @RequestBody @Valid ConnectParentByEmailRequest request
    ) {
        userService.connectParentByEmail(user.userId(), request.email());
        return ResponseBody.success(null);
    }

    @PostMapping("/pin")
    public ResponseBody<Void> setPinNumber(
            @AuthenticationPrincipal AuthenticatedUser user,
            @RequestBody @Valid PinNumberRequest request
    ){
        System.out.println(user);
        userService.setPinNumber(user.userId(), request.pin());
        return ResponseBody.success(null);
    }

    @PostMapping("/pin/check")
    public ResponseBody<Void> checkPinNumber(
            @AuthenticationPrincipal AuthenticatedUser user,
            @RequestBody @Valid PinNumberRequest request
    ){
        userService.checkPinNumber(user.userId(), request.pin());
        return ResponseBody.success(null);
    }
}
