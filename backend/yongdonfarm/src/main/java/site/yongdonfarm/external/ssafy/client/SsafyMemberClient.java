package site.yongdonfarm.external.ssafy.client;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import site.yongdonfarm.external.ssafy.dto.request.SsafyAuthRequest;
import site.yongdonfarm.external.ssafy.dto.response.SsafyAuthResponse;

import static site.yongdonfarm.external.ssafy.constant.SsafyApiSpec.*;

@Component
public class SsafyMemberClient extends SsafyClient {

    public SsafyMemberClient(RestClient ssafyRestClient, ObjectMapper objectMapper) {
        super(ssafyRestClient, objectMapper);
    }

    public SsafyAuthResponse createMember(SsafyAuthRequest request) {
        return post(
                CREATE_MEMBER,
                request,
                SsafyAuthResponse.class
        );
    }

    public SsafyAuthResponse searchMember(SsafyAuthRequest request) {
        return post(
                SEARCH_MEMBER,
                request,
                SsafyAuthResponse.class
        );
    }
}
