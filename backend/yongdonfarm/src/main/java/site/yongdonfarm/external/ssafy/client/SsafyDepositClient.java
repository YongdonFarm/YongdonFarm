package site.yongdonfarm.external.ssafy.client;

import org.springframework.web.client.RestClient;
import site.yongdonfarm.external.ssafy.dto.request.deposit.CreateDepositProductRequest;
import site.yongdonfarm.external.ssafy.dto.response.deposit.CreateDepositProductResponse;
import site.yongdonfarm.external.ssafy.validator.SsafyResponseValidator;

import static site.yongdonfarm.external.ssafy.constant.SsafyApiSpec.*;

public class SsafyDepositClient extends SsafyHeaderClient {
    public SsafyDepositClient(
            RestClient ssafyRestClient,
            SsafyResponseValidator validator
    ) {
        super(ssafyRestClient, validator);
    }

    public CreateDepositProductResponse createDepositProduct(
            CreateDepositProductRequest request
    ) {
        return postAndValidate(
                CREATE_DEPOSIT_PRODUCT,
                request,
                CreateDepositProductResponse.class
        );
    }
}
