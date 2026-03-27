package site.yongdonfarm.quest.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.quest.dto.response.QuestTemplateResponse;
import site.yongdonfarm.quest.service.QuestQueryService;

@RestController
@RequiredArgsConstructor
public class QuestController {

    private final QuestQueryService questQueryService;

    @GetMapping("/parents/quest-templates")
    public ResponseBody<QuestTemplateResponse> getQuestTemplates(
            @RequestParam(required = false) String category
    ) {
        QuestTemplateResponse response =
                questQueryService.getQuestTemplates(category);

        return ResponseBody.success(response);
    }
}
