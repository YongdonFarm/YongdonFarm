package site.yongdonfarm.quest.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.quest.dto.request.ParentQuestTemplateCreateRequest;
import site.yongdonfarm.quest.dto.response.ParentQuestTemplateCreateResponse;
import site.yongdonfarm.quest.dto.response.QuestTemplateResponse;
import site.yongdonfarm.quest.service.ParentQuestTemplateCommandService;
import site.yongdonfarm.quest.service.QuestQueryService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
public class QuestController {

    private final QuestQueryService questQueryService;
    private final ParentQuestTemplateCommandService parentQuestTemplateCommandService;

    @GetMapping("/parents/quest-templates")
    public ResponseBody<QuestTemplateResponse> getQuestTemplates(
            @RequestParam(required = false) String category
    ) {
        QuestTemplateResponse response =
                questQueryService.getQuestTemplates(category);

        return ResponseBody.success(response);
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
}
