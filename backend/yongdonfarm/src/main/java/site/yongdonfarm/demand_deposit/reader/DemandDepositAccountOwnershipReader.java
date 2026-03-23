package site.yongdonfarm.demand_deposit.reader;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import site.yongdonfarm.external.ssafy.client.SsafyDemandDepositClient;
import site.yongdonfarm.external.ssafy.dto.request.demand_deposit.InquireDemandDepositAccountListRequest;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.InquireDemandDepositAccountListResponse;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload.DemandDepositAccountRec;
import site.yongdonfarm.external.ssafy.factory.SsafyDemandDepositRequestFactory;

@Component
@RequiredArgsConstructor
public class DemandDepositAccountOwnershipReader {

    private final SsafyDemandDepositClient ssafyDemandDepositClient;
    private final SsafyDemandDepositRequestFactory ssafyDemandDepositRequestFactory;

    public boolean exists(String userKey, String accountNumber) {
        InquireDemandDepositAccountListRequest request =
                ssafyDemandDepositRequestFactory.inquireAccountList(userKey);

        InquireDemandDepositAccountListResponse response =
                ssafyDemandDepositClient.inquireAccountList(request);

        return response.rec().stream()
                .map(DemandDepositAccountRec::accountNo)
                .anyMatch(accountNumber::equals);
    }
}
