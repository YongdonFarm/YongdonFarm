package site.yongdonfarm.ai.client;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.MediaType;
import org.springframework.http.codec.ServerSentEvent;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Flux;
import site.yongdonfarm.ai.dto.request.GmsRequest;


@Component
public class GmsClient {
    private final WebClient webClient;
    public GmsClient(
            WebClient.Builder webClientBuilder,
            @Value("${gms.url}") String gmsUrl,
            @Value("${gms.key}") String gmsKey
    ){
        this.webClient = webClientBuilder
                .baseUrl(gmsUrl)
                .defaultHeader("Authorization", "Bearer " + gmsKey)
                .build();
    }

    public Flux<String> requestCoachMessageStream(GmsRequest request){
        return webClient.post()
                .contentType(MediaType.APPLICATION_JSON)
                .accept(MediaType.TEXT_EVENT_STREAM)
                .bodyValue(request)
                .retrieve()
                .bodyToFlux(new ParameterizedTypeReference<ServerSentEvent<String>>() {})
                .mapNotNull(ServerSentEvent::data);
    }
}
