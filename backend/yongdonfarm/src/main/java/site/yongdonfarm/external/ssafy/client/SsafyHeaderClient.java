package site.yongdonfarm.external.ssafy.client;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.web.client.RestClient;
import site.yongdonfarm.external.ssafy.constant.SsafyApiSpec;
import site.yongdonfarm.external.ssafy.dto.response.HasHeader;
import site.yongdonfarm.external.ssafy.validator.SsafyResponseValidator;

public abstract class SsafyHeaderClient extends SsafyClient {
    protected final SsafyResponseValidator validator;

    protected SsafyHeaderClient(
            RestClient ssafyRestClient,
            ObjectMapper objectMapper,
            SsafyResponseValidator validator
    ) {
        super(ssafyRestClient, objectMapper);
        this.validator = validator;
    }

    protected <T, R extends HasHeader> R postAndValidate(SsafyApiSpec apiSpec, T request, Class<R> responseType) {
        R response = post(apiSpec, request, responseType);
        validator.validate(response.header());
        return response;
    }
}
