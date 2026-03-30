package site.yongdonfarm.demand_deposit.reader;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import site.yongdonfarm.external.ssafy.client.SsafyDemandDepositClient;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.InquireTransactionHistoryListResponse;
import site.yongdonfarm.external.ssafy.enums.TransactionFilterType;
import site.yongdonfarm.external.ssafy.enums.TransactionSortType;
import site.yongdonfarm.external.ssafy.factory.SsafyDemandDepositRequestFactory;

@Component
@RequiredArgsConstructor
public class DemandDepositTransactionReader {

    private final SsafyDemandDepositClient ssafyDemandDepositClient;
    private final SsafyDemandDepositRequestFactory ssafyDemandDepositRequestFactory;

    public InquireTransactionHistoryListResponse read(
            String userKey,
            String accountNo,
            String startDate,
            String endDate,
            TransactionFilterType filterType,
            TransactionSortType sortType
    ) {
        return ssafyDemandDepositClient.inquireTransactionHistoryList(
                ssafyDemandDepositRequestFactory.inquireTransactionHistoryList(
                        userKey,
                        accountNo,
                        startDate,
                        endDate,
                        filterType.getSsafyCode(),
                        sortType.getSsafyCode()
                )
        );
    }
}
