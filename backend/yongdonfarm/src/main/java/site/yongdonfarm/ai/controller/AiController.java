package site.yongdonfarm.ai.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import site.yongdonfarm.ai.dto.response.AiGenerateResponse;
import site.yongdonfarm.ai.service.AiGenerateService;
import site.yongdonfarm.common.response.ResponseBody;

@RestController
@RequiredArgsConstructor
@RequestMapping("/ai")
public class AiController {
    private final AiGenerateService aiGenerateService;

    @PostMapping("/generate")
    public ResponseBody<AiGenerateResponse> generate(
           // @AuthenticationPrincipal String userKey
    ){
       // AiGenerateResponse response = aiGenerateService.generate(userKey);
        AiGenerateResponse response = aiGenerateService.generate();
        return ResponseBody.success(response);
    }
}
