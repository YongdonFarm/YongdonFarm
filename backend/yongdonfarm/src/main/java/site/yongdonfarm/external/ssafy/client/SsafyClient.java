package site.yongdonfarm.external.ssafy.client;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestClientResponseException;
import site.yongdonfarm.external.ssafy.dto.response.SsafyErrorResponse;
import site.yongdonfarm.external.ssafy.exception.ExternalApiException;
import site.yongdonfarm.external.ssafy.constant.SsafyApiSpec;
import site.yongdonfarm.external.ssafy.exception.SsafyExternalErrorCode;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@RequiredArgsConstructor
public abstract class SsafyClient {

    protected final RestClient ssafyRestClient;
    protected final ObjectMapper objectMapper;

    protected <T, R> R post(SsafyApiSpec apiSpec, T request, Class<R> responseType) {
        try {
            logRequest(apiSpec, request);

            R response = ssafyRestClient.post()
                    .uri(apiSpec.getPath())
                    .body(request)
                    .retrieve()
                    .body(responseType);

            logResponse(apiSpec, response);

            return requireResponseBody(apiSpec, response);

        } catch (RestClientResponseException e) {
            logHttpError(apiSpec, e);
            throw handleHttpError(apiSpec, e);
        } catch (RestClientException e) {
            log.error("SSAFY CLIENT ERROR [{}] : {}", apiSpec.getApiName(), e.getMessage(), e);
            throw new ExternalApiException(
                    apiSpec.getApiName(),
                    SsafyExternalErrorCode.CLIENT_ERROR
            );
        }
    }

    private <T> void logRequest(SsafyApiSpec apiSpec, T request) {
        try {
            log.info("SSAFY REQUEST [{}] : {}",
                    apiSpec.getApiName(),
                    objectMapper.writeValueAsString(request));
        } catch (JsonProcessingException e) {
            log.warn("SSAFY REQUEST 로깅 실패 api={}", apiSpec.getApiName(), e);
        }
    }

    private <R> void logResponse(SsafyApiSpec apiSpec, R response) {
        try {
            log.info("SSAFY RESPONSE [{}] : {}",
                    apiSpec.getApiName(),
                    objectMapper.writeValueAsString(response));
        } catch (JsonProcessingException e) {
            log.warn("SSAFY RESPONSE 로깅 실패 api={}", apiSpec.getApiName(), e);
        }
    }

    private void logHttpError(SsafyApiSpec apiSpec, RestClientResponseException e) {
        log.error("SSAFY HTTP ERROR [{}] status={} body={}",
                apiSpec.getApiName(),
                e.getStatusCode(),
                e.getResponseBodyAsString(),
                e);
    }

    private <R> R requireResponseBody(SsafyApiSpec apiSpec, R response) {
        if (response == null) {
            throw new ExternalApiException(
                    apiSpec.getApiName(),
                    SsafyExternalErrorCode.EMPTY_RESPONSE
            );
        }
        return response;
    }

    private ExternalApiException handleHttpError(
            SsafyApiSpec apiSpec,
            RestClientResponseException e
    ) {
        String responseBody = e.getResponseBodyAsString();
        SsafyErrorResponse errorResponse = parseErrorResponse(responseBody);

        if (errorResponse != null
                && hasText(errorResponse.responseCode())
                && hasText(errorResponse.responseMessage())) {
            return new ExternalApiException(
                    apiSpec.getApiName(),
                    errorResponse.responseCode(),
                    errorResponse.responseMessage()
            );
        }

        return new ExternalApiException(
                apiSpec.getApiName(),
                SsafyExternalErrorCode.HTTP_ERROR.getCode(),
                SsafyExternalErrorCode.HTTP_ERROR.getMessage()
        );
    }

    private SsafyErrorResponse parseErrorResponse(String responseBody) {
        if (!hasText(responseBody)) {
            return null;
        }

        try {
            return objectMapper.readValue(responseBody, SsafyErrorResponse.class);
        } catch (JsonProcessingException e) {
            return null;
        }
    }

    private static boolean hasText(String value) {
        return value != null && !value.isBlank();
    }
}
