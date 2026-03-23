package site.yongdonfarm.user.controller;


import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;
import site.yongdonfarm.user.dto.response.ChildMainResponse;
import site.yongdonfarm.user.service.ChildMainQueryService;

@RestController
@RequiredArgsConstructor
public class ChildController {

    private final ChildMainQueryService childMainQueryService;

    @GetMapping("/child")
    public ResponseBody<ChildMainResponse> getChildMain(
            @AuthenticationPrincipal AuthenticatedUser authenticatedUser
    ) {
        ChildMainResponse response = childMainQueryService.getMain(authenticatedUser);
        return ResponseBody.success(response);
    }
}
