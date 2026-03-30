package site.yongdonfarm.external.ssafy.factory;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import site.yongdonfarm.external.ssafy.config.SsafyBankProperties;
import site.yongdonfarm.external.ssafy.dto.request.deposit.*;

import static site.yongdonfarm.external.ssafy.constant.SsafyApiSpec.*;

@Component
@RequiredArgsConstructor
public class SsafyDepositRequestFactory {
    private final SsafyBankProperties properties;
    private final SsafyCommonFactory ssafyCommonFactory;

    public CreateDepositProductRequest createDepositProduct(
            String accountName,
            String accountDescription,
            String subscriptionPeriod,
            String minSubscriptionBalance,
            String maxSubscriptionBalance,
            String interestRate,
            String rateDescription
    ) {
        return new CreateDepositProductRequest(
                ssafyCommonFactory.create(CREATE_DEPOSIT_PRODUCT),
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

    public InquireDepositProductsRequest inquireDepositProducts() {
        return new InquireDepositProductsRequest(
                ssafyCommonFactory.create(INQUIRE_DEPOSIT_PRODUCTS)
        );
    }

    public CreateDepositAccountRequest createDepositAccount(
            String userKey,
            String withdrawalAccountNo,
            String accountTypeUniqueNo,
            String depositBalance
    ) {
        return new CreateDepositAccountRequest(
                ssafyCommonFactory.create(CREATE_DEPOSIT_ACCOUNT, userKey),
                withdrawalAccountNo,
                accountTypeUniqueNo,
                depositBalance
        );
    }

    public InquireDepositInfoListRequest inquireDepositInfoList(String userKey) {
        return new InquireDepositInfoListRequest(
                ssafyCommonFactory.create(INQUIRE_DEPOSIT_INFO_LIST, userKey)
        );
    }

    public InquireDepositInfoDetailRequest inquireDepositInfoDetail(
            String userKey,
            String accountNo
    ) {
        return new InquireDepositInfoDetailRequest(
                ssafyCommonFactory.create(INQUIRE_DEPOSIT_INFO_DETAIL, userKey),
                accountNo
        );
    }

    public InquireDepositPaymentRequest inquireDepositPayment(
            String userKey,
            String accountNo
    ) {
        return new InquireDepositPaymentRequest(
                ssafyCommonFactory.create(INQUIRE_DEPOSIT_PAYMENT, userKey),
                accountNo
        );
    }

    public InquireDepositExpiryInterestRequest inquireDepositExpiryInterest(
            String userKey,
            String accountNo
    ) {
        return new InquireDepositExpiryInterestRequest(
                ssafyCommonFactory.create(INQUIRE_DEPOSIT_EXPIRY_INTEREST, userKey),
                accountNo
        );
    }

    public InquireDepositEarlyTerminationInterestRequest inquireDepositEarlyTerminationInterest(
            String userKey,
            String accountNo
    ) {
        return new InquireDepositEarlyTerminationInterestRequest(
                ssafyCommonFactory.create(INQUIRE_DEPOSIT_EARLY_TERMINATION_INTEREST, userKey),
                accountNo
        );
    }

    public DeleteDepositAccountRequest deleteDepositAccount(
            String userKey,
            String accountNo
    ) {
        return new DeleteDepositAccountRequest(
                ssafyCommonFactory.create(DELETE_DEPOSIT_ACCOUNT, userKey),
                accountNo
        );
    }
}
