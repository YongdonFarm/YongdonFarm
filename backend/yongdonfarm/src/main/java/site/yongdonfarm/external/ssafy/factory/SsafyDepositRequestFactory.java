package site.yongdonfarm.external.ssafy.factory;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import site.yongdonfarm.external.ssafy.config.SsafyBankProperties;
import site.yongdonfarm.external.ssafy.dto.request.deposit.CreateDepositProductRequest;

import static site.yongdonfarm.external.ssafy.constant.SsafyApiSpec.CREATE_DEPOSIT_PRODUCT;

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
}
