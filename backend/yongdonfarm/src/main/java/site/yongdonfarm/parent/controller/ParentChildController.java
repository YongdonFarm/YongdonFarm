package site.yongdonfarm.parent.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;

import org.springframework.web.bind.annotation.*;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.parent.dto.response.ParentChildDetailResponse;
import site.yongdonfarm.parent.dto.response.ParentMeResponse;
import site.yongdonfarm.parent.service.ParentQueryService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
@RequestMapping("/parents")
public class ParentChildController {
    private final ParentQueryService parentQueryService;

    @GetMapping("/children/{childId}")
    public ResponseBody<ParentChildDetailResponse> getParentChildDetail(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long childId
    ) {
        ParentChildDetailResponse response =
                parentQueryService.getParentChildDetail(user.userId(), childId);
        return ResponseBody.success(response);
    }

    @GetMapping("/me")
    public ResponseBody<ParentMeResponse> getParentMe(
            @AuthenticationPrincipal AuthenticatedUser user
    ) {
        ParentMeResponse response = parentQueryService.getParentMe(user.userId());
        return ResponseBody.success(response);
    }
}
