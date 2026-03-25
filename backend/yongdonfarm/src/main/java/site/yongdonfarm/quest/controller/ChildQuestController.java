package site.yongdonfarm.quest.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import site.yongdonfarm.common.response.ResponseBody;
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
}