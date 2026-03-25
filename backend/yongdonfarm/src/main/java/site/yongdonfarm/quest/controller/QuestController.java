package site.yongdonfarm.quest.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.quest.dto.request.ParentQuestCreateRequest;
import site.yongdonfarm.quest.dto.response.ParentQuestDetailResponse;
import site.yongdonfarm.quest.service.ParentQuestService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
@RequestMapping("/parent/children/{childId}/quest")
public class QuestController {
    private final ParentQuestService parentQuestService;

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
