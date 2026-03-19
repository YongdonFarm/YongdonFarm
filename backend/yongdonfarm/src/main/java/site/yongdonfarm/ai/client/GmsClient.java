package site.yongdonfarm.ai.client;

import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import site.yongdonfarm.ai.dto.request.GmsRequest;
import site.yongdonfarm.ai.dto.response.GmsResponse;

@Component
@RequiredArgsConstructor
public class GmsClient {
    private final WebClient.Builder webClientBuilder;

    @Value("${gms.url}")
    private String gmsUrl;

    @Value("${gms.key}")
    private String gmsKey;

    public GmsResponse requestCoachMessage(GmsRequest request){
        return webClientBuilder.build()
                .post()
                .uri(gmsUrl)
                .header("Content-Type", "application/json")
                .header("Authorization", "Bearer " + gmsKey)
                .bodyValue(request)
                .retrieve()
                .bodyToMono(GmsResponse.class)
                .block();
    }
}
