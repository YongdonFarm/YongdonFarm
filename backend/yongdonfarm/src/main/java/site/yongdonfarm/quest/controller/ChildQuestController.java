package site.yongdonfarm.quest.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.quest.dto.request.ChildQuestReviewRequest;
import site.yongdonfarm.quest.dto.request.ChildQuestStatusUpdateRequest;
import site.yongdonfarm.quest.dto.response.ChildQuestSearchResponse;
import site.yongdonfarm.quest.service.ChildQuestQueryService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
@RequestMapping("/quests")
public class ChildQuestController {

    private final ChildQuestQueryService childQuestQueryService;

    @GetMapping
    public ResponseBody<ChildQuestSearchResponse> getQuests(
            @AuthenticationPrincipal AuthenticatedUser user,
            @RequestParam String status
    ) {
        ChildQuestSearchResponse response = childQuestQueryService.searchQuests(user, status);
        return ResponseBody.success(response);
    }

    @PatchMapping("/{questId}")
    public ResponseBody<Void> updateQuestStatus(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long questId,
            @Valid @RequestBody ChildQuestStatusUpdateRequest request
    ) {
        childQuestQueryService.updateQuestStatus(user.userId(), questId, request.status());
        return ResponseBody.success(null);
    }

    @PostMapping("/review")
    public ResponseBody<Void> requestQuestReview(
            @AuthenticationPrincipal AuthenticatedUser user,
            @Valid @RequestBody ChildQuestReviewRequest request
    ) {
        childQuestQueryService.requestQuestReview(user.userId(), request);
        return ResponseBody.success(null);
    }
}