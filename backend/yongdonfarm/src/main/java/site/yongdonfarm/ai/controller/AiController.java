package site.yongdonfarm.ai.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.http.codec.ServerSentEvent;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import reactor.core.publisher.Flux;
import site.yongdonfarm.ai.dto.response.GmsStreamResponse;
import site.yongdonfarm.ai.service.AiGenerateService;

@RestController
@RequiredArgsConstructor
@RequestMapping("/ai")
public class AiController {
    private final AiGenerateService aiGenerateService;

    @PostMapping(value = "/generate", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public Flux<ServerSentEvent<GmsStreamResponse>> generateStream() {
        return aiGenerateService.generateStream()
                .map(response -> ServerSentEvent.<GmsStreamResponse>builder()
                        .event(response.type())
                        .data(response)
                        .build());
    }
}
