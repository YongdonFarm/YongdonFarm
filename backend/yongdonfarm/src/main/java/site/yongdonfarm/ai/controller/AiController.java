package site.yongdonfarm.ai.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.CookieValue;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import site.yongdonfarm.ai.dto.response.AiGenerateResponse;
import site.yongdonfarm.ai.service.AiGenerateService;

@RestController
@RequiredArgsConstructor
@RequestMapping("/ai")
public class AiController {
    private final AiGenerateService aiGenerateService;

    @PostMapping("/generate")
    public ResponseEntity<AiGenerateResponse> generate(
           // @AuthenticationPrincipal String userKey
    ){
       // AiGenerateResponse response = aiGenerateService.generate(userKey);
        AiGenerateResponse response = aiGenerateService.generate();
        return ResponseEntity.ok(response);
    }
}
