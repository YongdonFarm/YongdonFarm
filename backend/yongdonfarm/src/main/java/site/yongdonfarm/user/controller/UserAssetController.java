package site.yongdonfarm.user.controller;


import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;
import site.yongdonfarm.user.dto.response.UserAssetsResponse;
import site.yongdonfarm.user.service.UserAssetQueryService;

@RestController
@RequiredArgsConstructor
public class UserAssetController {

    private final UserAssetQueryService userAssetQueryService;

    @GetMapping("/users/assets")
    public ResponseBody<UserAssetsResponse> getMyAssets(
            @AuthenticationPrincipal AuthenticatedUser user
    ) {
        UserAssetsResponse response = userAssetQueryService.getMyAssets(user);
        return ResponseBody.success(response);
    }
}
