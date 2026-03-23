package site.yongdonfarm.demand_deposit.reader;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import site.yongdonfarm.demand_deposit.dto.response.DemandDepositBalanceResponse;
import site.yongdonfarm.external.ssafy.client.SsafyDemandDepositClient;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.InquireDemandDepositAccountBalanceResponse;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload.InquireDemandDepositAccountBalanceRec;
import site.yongdonfarm.external.ssafy.factory.SsafyDemandDepositRequestFactory;

@Component
@RequiredArgsConstructor
public class DemandDepositBalanceReader {

    private final SsafyDemandDepositClient ssafyDemandDepositClient;
    private final SsafyDemandDepositRequestFactory ssafyDemandDepositRequestFactory;

    public DemandDepositBalanceResponse read(String userKey, String accountNumber) {
        InquireDemandDepositAccountBalanceResponse response =
                ssafyDemandDepositClient.inquireAccountBalance(
                        ssafyDemandDepositRequestFactory.inquireAccountBalance(userKey, accountNumber)
                );

        InquireDemandDepositAccountBalanceRec rec = response.rec();

        return new DemandDepositBalanceResponse(
                rec.accountNo(),
                Long.parseLong(rec.accountBalance())
        );
    }
}
