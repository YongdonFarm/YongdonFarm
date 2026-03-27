package site.yongdonfarm.quest.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.quest.dto.response.ChildQuestMainResponse;
import site.yongdonfarm.quest.service.ParentChildQuestMainQueryService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
@RequestMapping("/parents/children")
public class ParentChildQuestController {

    private final ParentChildQuestMainQueryService parentChildQuestMainQueryService;

    @GetMapping("/{childId}/quest")
    public ResponseBody<ChildQuestMainResponse> getChildQuestMain(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long childId
    ) {
        ChildQuestMainResponse response =
                parentChildQuestMainQueryService.getChildQuestMain(user.userId(), childId);

        return ResponseBody.success(response);
    }
}
