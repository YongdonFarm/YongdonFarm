package site.yongdonfarm.external.ssafy.client;

import lombok.RequiredArgsConstructor;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestClientResponseException;
import site.yongdonfarm.common.exception.ExternalApiException;
import site.yongdonfarm.external.ssafy.constant.SsafyApiSpec;

@RequiredArgsConstructor
public abstract class SsafyClient {
    protected final RestClient ssafyRestClient;

    protected <T, R> R post(SsafyApiSpec apiSpec, T request, Class<R> responseType) {
        try {
            R response = ssafyRestClient.post()
                    .uri(apiSpec.getPath())
                    .body(request)
                    .retrieve()
                    .body(responseType);

            if (response == null) {
                throw new ExternalApiException(
                        apiSpec.getApiName(),
                        "EMPTY_RESPONSE",
                        "SSAFY API 응답 바디가 비어 있습니다."
                );
            }

            return response;
        } catch (RestClientResponseException e) {
            throw new ExternalApiException(
                    apiSpec.getApiName(),
                    "HTTP_" + e.getStatusCode().value(),
                    "SSAFY API 호출 중 HTTP 오류가 발생했습니다."
            );
        } catch (RestClientException e) {
            throw new ExternalApiException(
                    apiSpec.getApiName(),
                    "CLIENT_ERROR",
                    "SSAFY API 호출 중 통신 오류가 발생했습니다."
            );
        }
    }
}
