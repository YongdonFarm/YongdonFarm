package site.yongdonfarm.ai.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.codec.ServerSentEvent;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Flux;
import site.yongdonfarm.ai.factory.SseEventFactory;
import site.yongdonfarm.ai.sse.event.AiChatSseEvent;
import site.yongdonfarm.ai.service.AiConsumeAnalysisService;
import site.yongdonfarm.demand_deposit.service.DemandDepositTransactionHistoryService;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload.InquireTransactionHistoryRec;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequiredArgsConstructor
public class AiController {

    private final AiConsumeAnalysisService analysisService;
    private final DemandDepositTransactionHistoryService demandDepositTransactionHistoryService;

    public static final String NO_TRANSACTION_HISTORY =
            "최근 거래내역이 없습니다.";

    @GetMapping(value = "/ai-chat/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public Flux<ServerSentEvent<AiChatSseEvent>> streamAiChat(
            @AuthenticationPrincipal AuthenticatedUser auth
    ) {
        final List<InquireTransactionHistoryRec> transactions =
                demandDepositTransactionHistoryService.getRecentTransactions(auth);

        if (transactions.isEmpty()) {
            return Flux.just(
                    SseEventFactory.connected(),
                    SseEventFactory.completed(NO_TRANSACTION_HISTORY, LocalDateTime.now())
            );
        }

        return analysisService.streamAnalyze(auth, transactions);
    }
}
