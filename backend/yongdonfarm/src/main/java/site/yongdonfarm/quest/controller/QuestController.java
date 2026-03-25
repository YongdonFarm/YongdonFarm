package site.yongdonfarm.quest.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.quest.dto.request.ParentQuestCreateRequest;
import site.yongdonfarm.quest.dto.request.ParentQuestReviewAddRequest;
import site.yongdonfarm.quest.dto.request.ParentQuestUpdateRequest;
import site.yongdonfarm.quest.dto.response.ParentQuestDetailResponse;
import site.yongdonfarm.quest.dto.response.ParentQuestReviewResponse;
import site.yongdonfarm.quest.dto.response.ParentQuestSearchResponse;
import site.yongdonfarm.quest.service.ParentQuestService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
@RequestMapping("/parent/children/{childId}/quest")
public class QuestController {
    private final ParentQuestService parentQuestService;

    @PostMapping("/{parentQuestId}/review/add")
    public ResponseBody<Void> addReview(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long childId,
            @PathVariable Long parentQuestId,
            @Valid @RequestBody ParentQuestReviewAddRequest request
    ) {
        parentQuestService.addReview(user.userId(), childId, parentQuestId, request.review());
        return ResponseBody.success(null);
    }

    @GetMapping("/{parentQuestId}/review")
    public ResponseBody<ParentQuestReviewResponse> getReviewQuest(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long childId,
            @PathVariable Long parentQuestId
    ) {
        ParentQuestReviewResponse response =
                parentQuestService.getReviewQuest(user.userId(), childId, parentQuestId);

        return ResponseBody.success(response);
    }

    @GetMapping("/search")
    public ResponseBody<ParentQuestSearchResponse> searchParentQuest(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long childId,
            @RequestParam(required = false) String category
    ) {
        ParentQuestSearchResponse response =
                parentQuestService.searchParentQuest(user.userId(), childId, category);

        return ResponseBody.success(response);
    }

    @DeleteMapping("/{questId}")
    public ResponseBody<Void> deletePublishedQuest(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long childId,
            @PathVariable Long questId
    ) {
        parentQuestService.deletePublishedQuest(user.userId(), childId, questId);
        return ResponseBody.success(null);
    }

    @PostMapping("/{questId}")
    public ResponseBody<Void> publishQuest(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long childId,
            @PathVariable Long questId
    ) {
        parentQuestService.publishQuest(user.userId(), childId, questId);
        return ResponseBody.success(null);
    }

    @PutMapping("/{questId}")
    public ResponseBody<Void> updateParentQuest(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long childId,
            @PathVariable Long questId,
            @RequestBody ParentQuestUpdateRequest request
    ) {
        parentQuestService.updateParentQuest(user.userId(), childId, questId, request);
        return ResponseBody.success(null);
    }

    @GetMapping("/{questId}")
    public ResponseBody<ParentQuestDetailResponse> getParentQuest(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long childId,
            @PathVariable Long questId
    ) {
        ParentQuestDetailResponse response =
                parentQuestService.getParentQuest(user.userId(), childId, questId);

        return ResponseBody.success(response);
    }

    @PostMapping("/create")
    public ResponseBody<Void> createParentQuest(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long childId,
            @Valid @RequestBody ParentQuestCreateRequest request
    ) {
        parentQuestService.createParentQuest(user.userId(), childId, request);
        return ResponseBody.success(null);
    }
}
