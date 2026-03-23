package site.yongdonfarm.demand_deposit.reader;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import site.yongdonfarm.demand_deposit.dto.response.InquireAccountHolderNameResponse;
import site.yongdonfarm.external.ssafy.client.SsafyDemandDepositClient;
import site.yongdonfarm.external.ssafy.dto.request.demand_deposit.InquireDemandDepositAccountHolderNameRequest;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.InquireDemandDepositAccountHolderNameResponse;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload.InquireDemandDepositAccountHolderNameRec;
import site.yongdonfarm.external.ssafy.factory.SsafyDemandDepositRequestFactory;

@Component
@RequiredArgsConstructor
public class DemandDepositAccountHolderNameReader {

    private final SsafyDemandDepositClient ssafyDemandDepositClient;
    private final SsafyDemandDepositRequestFactory ssafyDemandDepositRequestFactory;

    public InquireAccountHolderNameResponse inquire(String userKey, String accountNumber) {
        InquireDemandDepositAccountHolderNameRequest request =
                ssafyDemandDepositRequestFactory.inquireAccountHolderName(userKey, accountNumber);

        InquireDemandDepositAccountHolderNameResponse response =
                ssafyDemandDepositClient.inquireAccountHolderName(request);

        InquireDemandDepositAccountHolderNameRec rec = response.rec();

        return new InquireAccountHolderNameResponse(
                rec.bankName(),
                rec.accountNo(),
                rec.userName()
        );
    }
}
