package site.yongdonfarm.ai.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.codec.ServerSentEvent;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Flux;
import site.yongdonfarm.ai.sse.event.AiChatSseEvent;
import site.yongdonfarm.ai.service.AiConsumeAnalysisService;
import site.yongdonfarm.ai.service.TransactionHistoryService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
public class AiController {
    private final AiConsumeAnalysisService analysisService;
    private final TransactionHistoryService transactionHistoryService;

    @GetMapping(value = "/ai-chat/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public Flux<ServerSentEvent<AiChatSseEvent>> streamAiChat(
            @AuthenticationPrincipal AuthenticatedUser auth
    ) {
        String transactionHistoryText = transactionHistoryService.getTodayHistoryText(auth);
        return analysisService.streamAnalyze(auth, transactionHistoryText);
    }
}
