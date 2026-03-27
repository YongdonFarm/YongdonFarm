package site.yongdonfarm.quest.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.quest.dto.request.ParentQuestCustomCreateRequest;
import site.yongdonfarm.quest.dto.response.ChildQuestMainResponse;
import site.yongdonfarm.quest.service.ParentChildQuestMainQueryService;
import site.yongdonfarm.quest.service.ParentQuestCustomCommandService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
@RequestMapping("/parents")
public class ParentChildQuestController {

    private final ParentChildQuestMainQueryService parentChildQuestMainQueryService;
    private final ParentQuestCustomCommandService parentQuestCustomCommandService;

    @GetMapping("/children/{childId}/quest")
    public ResponseBody<ChildQuestMainResponse> getChildQuestMain(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long childId,
            @RequestParam(required = false) String category
    ) {
        ChildQuestMainResponse response =
                parentChildQuestMainQueryService.getChildQuestMain(
                        user.userId(),
                        childId,
                        category
                );

        return ResponseBody.success(response);
    }

    @PostMapping("/{childId}/quest/create")
    public ResponseBody<Void> createCustomQuestTemplate(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long childId,
            @Valid @RequestBody ParentQuestCustomCreateRequest request
    ) {
        parentQuestCustomCommandService.create(user.userId(), childId, request);
        return ResponseBody.success(null);
    }
}
