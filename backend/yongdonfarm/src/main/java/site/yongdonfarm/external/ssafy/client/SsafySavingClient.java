package site.yongdonfarm.external.ssafy.client;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import site.yongdonfarm.external.ssafy.dto.request.saving.CreateSavingAccountRequest;
import site.yongdonfarm.external.ssafy.dto.request.saving.CreateSavingProductRequest;
import site.yongdonfarm.external.ssafy.dto.request.saving.InquireSavingAccountListRequest;
import site.yongdonfarm.external.ssafy.dto.request.saving.InquireSavingProductsRequest;
import site.yongdonfarm.external.ssafy.dto.response.saving.CreateSavingAccountResponse;
import site.yongdonfarm.external.ssafy.dto.response.saving.CreateSavingProductResponse;
import site.yongdonfarm.external.ssafy.dto.response.saving.InquireSavingAccountListResponse;
import site.yongdonfarm.external.ssafy.dto.response.saving.InquireSavingProductsResponse;
import site.yongdonfarm.external.ssafy.validator.SsafyResponseValidator;

import static site.yongdonfarm.external.ssafy.constant.SsafyApiSpec.*;

@Component
public class SsafySavingClient extends SsafyHeaderClient {

    public SsafySavingClient(
            RestClient ssafyRestClient,
            ObjectMapper objectMapper,
            SsafyResponseValidator validator
    ) {
        super(ssafyRestClient, objectMapper, validator);
    }

    public CreateSavingProductResponse createSavingProduct(
            CreateSavingProductRequest request
    ) {
        return postAndValidate(
                CREATE_SAVING_PRODUCT,
                request,
                CreateSavingProductResponse.class
        );
    }

    public InquireSavingProductsResponse inquireSavingProducts(
            InquireSavingProductsRequest request
    ) {
        return postAndValidate(
                INQUIRE_SAVING_PRODUCTS,
                request,
                InquireSavingProductsResponse.class
        );
    }

    public CreateSavingAccountResponse createSavingAccount(
            CreateSavingAccountRequest request
    ) {
        return postAndValidate(
                CREATE_SAVING_ACCOUNT,
                request,
                CreateSavingAccountResponse.class
        );
    }

    public InquireSavingAccountListResponse inquireSavingAccountList(
            InquireSavingAccountListRequest request
    ) {
        return postAndValidate(
                INQUIRE_SAVING_ACCOUNT_LIST,
                request,
                InquireSavingAccountListResponse.class
        );
    }
}
