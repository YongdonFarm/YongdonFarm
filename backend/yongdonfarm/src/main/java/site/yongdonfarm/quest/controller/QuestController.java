package site.yongdonfarm.quest.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.quest.dto.request.ParentQuestTemplateCreateRequest;
import site.yongdonfarm.quest.dto.request.ParentQuestUpdateRequest;
import site.yongdonfarm.quest.dto.response.ParentQuestDetailResponse;
import site.yongdonfarm.quest.dto.response.ParentQuestTemplateCreateResponse;
import site.yongdonfarm.quest.dto.response.QuestTemplateResponse;
import site.yongdonfarm.quest.service.*;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
public class QuestController {

    private final QuestQueryService questQueryService;
    private final ParentQuestTemplateCommandService parentQuestTemplateCommandService;
    private final ParentQuestDetailQueryService parentQuestDetailQueryService;
    private final ParentQuestUpdateService parentQuestUpdateService;
    private final ParentQuestDeleteService parentQuestDeleteService;
    private final ParentQuestIssueService parentQuestIssueService;
    private final ParentQuestIssueCancelService parentQuestIssueCancelService;

    @GetMapping("/parents/quest-templates")
    public ResponseBody<QuestTemplateResponse> getQuestTemplates(
            @RequestParam(required = false) String category
    ) {
        QuestTemplateResponse response =
                questQueryService.getQuestTemplates(category);

        return ResponseBody.success(response);
    }

    @GetMapping("/parents/quest/{parentQuestId}")
    public ResponseBody<ParentQuestDetailResponse> getParentQuestDetail(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long parentQuestId
    ) {
        ParentQuestDetailResponse response =
                parentQuestDetailQueryService.getParentQuestDetail(user.userId(), parentQuestId);

        return ResponseBody.success(response);
    }

    @PutMapping("/parents/quest/{parentQuestId}")
    public ResponseBody<Void> updateParentQuest(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long parentQuestId,
            @Valid @RequestBody ParentQuestUpdateRequest request
    ) {
        parentQuestUpdateService.update(user.userId(), parentQuestId, request);
        return ResponseBody.success(null);
    }

    @PostMapping("/parents/children/{childId}/quest-templates/{questId}")
    public ResponseBody<ParentQuestTemplateCreateResponse> createParentQuestTemplate(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long childId,
            @PathVariable Long questId,
            @Valid @RequestBody ParentQuestTemplateCreateRequest request
    ) {
        ParentQuestTemplateCreateResponse response =
                parentQuestTemplateCommandService.create(
                        user.userId(),
                        childId,
                        questId,
                        request
                );

        return ResponseBody.success(response);
    }

    @PostMapping("/parents/quest/{parentQuestId}/issue")
    public ResponseBody<Void> issueParentQuest(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long parentQuestId
    ) {
        parentQuestIssueService.issue(user.userId(), parentQuestId);
        return ResponseBody.success(null);
    }

    @DeleteMapping("/parents/quest/{parentQuestId}")
    public ResponseBody<Void> deleteParentQuest(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long parentQuestId
    ) {
        parentQuestDeleteService.delete(user.userId(), parentQuestId);
        return ResponseBody.success(null);
    }

    @DeleteMapping("/parents/issue/{childQuestId}")
    public ResponseBody<Void> cancelIssuedQuest(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long childQuestId
    ) {
        parentQuestIssueCancelService.cancel(user.userId(), childQuestId);
        return ResponseBody.success(null);
    }
}
