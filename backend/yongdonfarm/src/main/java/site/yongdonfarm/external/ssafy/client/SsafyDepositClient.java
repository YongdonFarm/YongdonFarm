package site.yongdonfarm.external.ssafy.client;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import site.yongdonfarm.external.ssafy.dto.request.deposit.*;
import site.yongdonfarm.external.ssafy.dto.response.deposit.*;
import site.yongdonfarm.external.ssafy.validator.SsafyResponseValidator;

import static site.yongdonfarm.external.ssafy.constant.SsafyApiSpec.*;

@Component
public class SsafyDepositClient extends SsafyHeaderClient {
    public SsafyDepositClient(
            RestClient ssafyRestClient,
            ObjectMapper objectMapper,
            SsafyResponseValidator validator
    ) {
        super(ssafyRestClient, objectMapper, validator);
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

    public InquireDepositInfoDetailResponse inquireDepositInfoDetail(
            InquireDepositInfoDetailRequest request
    ) {
        return postAndValidate(
                INQUIRE_DEPOSIT_INFO_DETAIL,
                request,
                InquireDepositInfoDetailResponse.class
        );
    }

    public InquireDepositPaymentResponse inquireDepositPayment(
            InquireDepositPaymentRequest request
    ) {
        return postAndValidate(
                INQUIRE_DEPOSIT_PAYMENT,
                request,
                InquireDepositPaymentResponse.class
        );
    }

    public InquireDepositExpiryInterestResponse inquireDepositExpiryInterest(
            InquireDepositExpiryInterestRequest request
    ) {
        return postAndValidate(
                INQUIRE_DEPOSIT_EXPIRY_INTEREST,
                request,
                InquireDepositExpiryInterestResponse.class
        );
    }

    public InquireDepositEarlyTerminationInterestResponse inquireDepositEarlyTerminationInterest(
            InquireDepositEarlyTerminationInterestRequest request
    ) {
        return postAndValidate(
                INQUIRE_DEPOSIT_EARLY_TERMINATION_INTEREST,
                request,
                InquireDepositEarlyTerminationInterestResponse.class
        );
    }

    public DeleteDepositAccountResponse deleteDepositAccount(
            DeleteDepositAccountRequest request
    ) {
        return postAndValidate(
                DELETE_DEPOSIT_ACCOUNT,
                request,
                DeleteDepositAccountResponse.class
        );
    }
}
