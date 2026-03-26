package site.yongdonfarm.parent.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;

import org.springframework.web.bind.annotation.*;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.parent.dto.request.GranaryRewardDeleteRequest;
import site.yongdonfarm.parent.dto.request.GranaryRewardUpdateRequest;
import site.yongdonfarm.parent.dto.response.ChildGranaryResponse;
import site.yongdonfarm.parent.service.GranaryService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
@RequestMapping("/parents")
public class GranaryController {
    private final GranaryService granaryService;

    @GetMapping("/children/{childId}/granary")
    public ResponseBody<ChildGranaryResponse> getChildGranary(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long childId
    ) {
        ChildGranaryResponse response = granaryService.getChildGranary(user.userId(), childId);
        return ResponseBody.success(response);
    }

    @PutMapping("/children/{childId}/granary/rewards")
    public ResponseBody<Void> updateGranaryReward(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long childId,
            @Valid @RequestBody GranaryRewardUpdateRequest request
    ) {
        granaryService.updateGranaryReward(user.userId(), childId, request);
        return ResponseBody.success(null);
    }

    @DeleteMapping("/children/{childId}/granary/rewards")
    public ResponseBody<Void> deleteGranaryReward(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long childId,
            @Valid @RequestBody GranaryRewardDeleteRequest request
    ) {
        granaryService.deleteGranaryReward(user.userId(), childId, request);
        return ResponseBody.success(null);
    }
}
