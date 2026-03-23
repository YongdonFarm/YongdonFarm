package site.yongdonfarm.external.ssafy.client;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import site.yongdonfarm.external.ssafy.dto.request.saving.*;
import site.yongdonfarm.external.ssafy.dto.response.saving.*;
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

    public InquireSavingAccountResponse inquireSavingAccount(
            InquireSavingAccountRequest request
    ) {
        return postAndValidate(
                INQUIRE_SAVING_ACCOUNT,
                request,
                InquireSavingAccountResponse.class
        );
    }

    public InquireSavingPaymentResponse inquireSavingPayment(
            InquireSavingPaymentRequest request
    ) {
        return postAndValidate(
                INQUIRE_SAVING_PAYMENT,
                request,
                InquireSavingPaymentResponse.class
        );
    }

    public InquireSavingExpiryInterestResponse inquireSavingExpiryInterest(
            InquireSavingExpiryInterestRequest request
    ) {
        return postAndValidate(
                INQUIRE_SAVING_EXPIRY_INTEREST,
                request,
                InquireSavingExpiryInterestResponse.class
        );
    }

    public InquireSavingEarlyTerminationInterestResponse inquireSavingEarlyTerminationInterest(
            InquireSavingEarlyTerminationInterestRequest request
    ) {
        return postAndValidate(
                INQUIRE_SAVING_EARLY_TERMINATION_INTEREST,
                request,
                InquireSavingEarlyTerminationInterestResponse.class
        );
    }

    public DeleteSavingAccountResponse deleteSavingAccount(
            DeleteSavingAccountRequest request
    ) {
        return postAndValidate(
                DELETE_SAVING_ACCOUNT,
                request,
                DeleteSavingAccountResponse.class
        );
    }
}
