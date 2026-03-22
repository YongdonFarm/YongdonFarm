package site.yongdonfarm.external.ssafy.factory;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import site.yongdonfarm.external.ssafy.config.SsafyBankProperties;
import site.yongdonfarm.external.ssafy.dto.request.saving.*;

import static site.yongdonfarm.external.ssafy.constant.SsafyApiSpec.*;

@Component
@RequiredArgsConstructor
public class SsafySavingRequestFactory {

    private final SsafyBankProperties properties;
    private final SsafyCommonFactory ssafyCommonFactory;

    public CreateSavingProductRequest createSavingProduct(
            String accountName,
            String accountDescription,
            String subscriptionPeriod,
            String minSubscriptionBalance,
            String maxSubscriptionBalance,
            String interestRate,
            String rateDescription
    ) {
        return new CreateSavingProductRequest(
                ssafyCommonFactory.create(CREATE_SAVING_PRODUCT),
                properties.institutionCode(),
                accountName,
                accountDescription,
                subscriptionPeriod,
                minSubscriptionBalance,
                maxSubscriptionBalance,
                interestRate,
                rateDescription
        );
    }

    public InquireSavingProductsRequest inquireSavingProducts() {
        return new InquireSavingProductsRequest(
                ssafyCommonFactory.create(INQUIRE_SAVING_PRODUCTS)
        );
    }

    public CreateSavingAccountRequest createSavingAccount(
            String userKey,
            String accountTypeUniqueNo,
            String depositBalance,
            String withdrawalAccountNo
    ) {
        return new CreateSavingAccountRequest(
                ssafyCommonFactory.create(CREATE_SAVING_ACCOUNT, userKey),
                accountTypeUniqueNo,
                depositBalance,
                withdrawalAccountNo
        );
    }

    public InquireSavingAccountListRequest inquireSavingAccountList(String userKey) {
        return new InquireSavingAccountListRequest(
                ssafyCommonFactory.create(INQUIRE_SAVING_ACCOUNT_LIST, userKey)
        );
    }

    public InquireSavingAccountRequest inquireSavingAccount(
            String userKey,
            String accountNo
    ) {
        return new InquireSavingAccountRequest(
                ssafyCommonFactory.create(INQUIRE_SAVING_ACCOUNT, userKey),
                accountNo
        );
    }

    public InquireSavingPaymentRequest inquireSavingPayment(
            String userKey,
            String accountNo
    ) {
        return new InquireSavingPaymentRequest(
                ssafyCommonFactory.create(INQUIRE_SAVING_PAYMENT, userKey),
                accountNo
        );
    }

    public InquireSavingExpiryInterestRequest inquireSavingExpiryInterest(
            String userKey,
            String accountNo
    ) {
        return new InquireSavingExpiryInterestRequest(
                ssafyCommonFactory.create(INQUIRE_SAVING_EXPIRY_INTEREST, userKey),
                accountNo
        );
    }

    public InquireSavingEarlyTerminationInterestRequest inquireSavingEarlyTerminationInterest(
            String userKey,
            String accountNo
    ) {
        return new InquireSavingEarlyTerminationInterestRequest(
                ssafyCommonFactory.create(INQUIRE_SAVING_EARLY_TERMINATION_INTEREST, userKey),
                accountNo
        );
    }

    public DeleteSavingAccountRequest deleteSavingAccount(
            String userKey,
            String accountNo
    ) {
        return new DeleteSavingAccountRequest(
                ssafyCommonFactory.create(DELETE_SAVING_ACCOUNT, userKey),
                accountNo
        );
    }
}