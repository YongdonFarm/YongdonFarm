package site.yongdonfarm.quest.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.quest.dto.request.ChildQuestReviewRequest;
import site.yongdonfarm.quest.dto.request.ChildQuestStatusUpdateRequest;
import site.yongdonfarm.quest.dto.response.ChildParentQuestSearchResponse;
import site.yongdonfarm.quest.dto.response.ChildQuestStatusUpdateResponse;
import site.yongdonfarm.quest.service.ChildParentQuestQueryService;
import site.yongdonfarm.quest.service.ChildQuestCommandService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
public class ChildParentQuestController {

    private final ChildParentQuestQueryService childParentQuestQueryService;
    private final ChildQuestCommandService childQuestCommandService;

    @GetMapping("/children/parent-quests")
    public ResponseBody<ChildParentQuestSearchResponse> getParentQuests(
            @AuthenticationPrincipal AuthenticatedUser user,
            @RequestParam String status
    ) {
        ChildParentQuestSearchResponse response =
                childParentQuestQueryService.search(user.userId(), status);

        return ResponseBody.success(response);
    }

    @PatchMapping("/children/quest/{childQuestId}")
    public ResponseBody<ChildQuestStatusUpdateResponse> updateQuestStatus(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long childQuestId,
            @Valid @RequestBody ChildQuestStatusUpdateRequest request
    ) {
        ChildQuestStatusUpdateResponse response =
                childQuestCommandService.updateStatus(user.userId(), childQuestId, request);

        return ResponseBody.success(response);
    }

    @PostMapping("/children/quest/{childQuestId}/review")
    public ResponseBody<Void> requestQuestReview(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long childQuestId,
            @Valid @RequestBody ChildQuestReviewRequest request
    ) {
        childQuestCommandService.requestReview(user.userId(), childQuestId, request);
        return ResponseBody.success(null);
    }
}
