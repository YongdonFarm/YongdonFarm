package site.yongdonfarm.external.ssafy.client;

import org.springframework.web.client.RestClient;
import site.yongdonfarm.external.ssafy.dto.request.deposit.CreateDepositAccountRequest;
import site.yongdonfarm.external.ssafy.dto.request.deposit.CreateDepositProductRequest;
import site.yongdonfarm.external.ssafy.dto.request.deposit.InquireDepositInfoListRequest;
import site.yongdonfarm.external.ssafy.dto.request.deposit.InquireDepositProductsRequest;
import site.yongdonfarm.external.ssafy.dto.response.deposit.CreateDepositAccountResponse;
import site.yongdonfarm.external.ssafy.dto.response.deposit.CreateDepositProductResponse;
import site.yongdonfarm.external.ssafy.dto.response.deposit.InquireDepositInfoListResponse;
import site.yongdonfarm.external.ssafy.dto.response.deposit.InquireDepositProductsResponse;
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

    public InquireDepositProductsResponse inquireDepositProducts(
            InquireDepositProductsRequest request
    ) {
        return postAndValidate(
                INQUIRE_DEPOSIT_PRODUCTS,
                request,
                InquireDepositProductsResponse.class
        );
    }

    public CreateDepositAccountResponse createDepositAccount(
            CreateDepositAccountRequest request
    ) {
        return postAndValidate(
                CREATE_DEPOSIT_ACCOUNT,
                request,
                CreateDepositAccountResponse.class
        );
    }

    public InquireDepositInfoListResponse inquireDepositInfoList(
            InquireDepositInfoListRequest request
    ) {
        return postAndValidate(
                INQUIRE_DEPOSIT_INFO_LIST,
                request,
                InquireDepositInfoListResponse.class
        );
    }
}
