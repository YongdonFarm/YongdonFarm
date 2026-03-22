package site.yongdonfarm.demand_deposit.reader;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.demand_deposit.dto.DemandDepositInfo;
import site.yongdonfarm.external.ssafy.client.SsafyDemandDepositClient;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.InquireDemandDepositAccountListResponse;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload.DemandDepositAccountRec;
import site.yongdonfarm.external.ssafy.factory.SsafyDemandDepositRequestFactory;

@Component
@RequiredArgsConstructor
public class DemandDepositReader {

    private final SsafyDemandDepositClient ssafyDemandDepositClient;
    private final SsafyDemandDepositRequestFactory ssafyDemandDepositRequestFactory;

    public DemandDepositInfo read(String userKey) {
        InquireDemandDepositAccountListResponse response = ssafyDemandDepositClient.inquireAccountList(ssafyDemandDepositRequestFactory.inquireAccountList(userKey));
        DemandDepositAccountRec account = response.rec().stream()
                .findFirst()
                .orElseThrow(() -> new GlobalException(ErrorCode.DEMAND_DEPOSIT_ACCOUNT_NOT_FOUND));

        return new DemandDepositInfo(
                account.accountNo(),
                Long.parseLong(account.accountBalance())
        );
    }
}
