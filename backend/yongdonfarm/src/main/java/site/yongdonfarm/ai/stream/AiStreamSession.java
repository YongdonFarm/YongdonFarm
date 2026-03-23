package site.yongdonfarm.ai.stream;


import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.http.codec.ServerSentEvent;
import reactor.core.publisher.Flux;
import site.yongdonfarm.ai.factory.SseEventFactory;
import site.yongdonfarm.ai.sse.event.AiChatSseEvent;

@RequiredArgsConstructor
public class AiStreamSession {

    private final ChatClient chatClient;
    private final StreamState state;

    public Flux<ServerSentEvent<AiChatSseEvent>> stream(String prompt) {
        return chatClient.prompt()
                .user(prompt)
                .stream()
                .content()
                .map(chunk -> {
                    state.append(chunk);
                    return SseEventFactory.chunk(chunk);
                });
    }
}
