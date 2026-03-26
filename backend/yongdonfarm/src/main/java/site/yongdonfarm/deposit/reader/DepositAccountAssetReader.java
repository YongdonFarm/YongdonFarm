package site.yongdonfarm.deposit.reader;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import site.yongdonfarm.deposit.dto.response.DepositAccountAssetInfo;
import site.yongdonfarm.external.ssafy.client.SsafyDepositClient;
import site.yongdonfarm.external.ssafy.dto.request.deposit.InquireDepositInfoListRequest;
import site.yongdonfarm.external.ssafy.dto.response.deposit.InquireDepositInfoListResponse;
import site.yongdonfarm.external.ssafy.dto.response.deposit.payload.DepositInfo;
import site.yongdonfarm.external.ssafy.factory.SsafyDepositRequestFactory;

import java.util.Collection;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class DepositAccountAssetReader {

    private final SsafyDepositClient ssafyDepositClient;
    private final SsafyDepositRequestFactory ssafyDepositRequestFactory;

    public List<DepositAccountAssetInfo> inquire(String userKey) {
        InquireDepositInfoListRequest request =
                ssafyDepositRequestFactory.inquireDepositInfoList(userKey);

        InquireDepositInfoListResponse response =
                ssafyDepositClient.inquireDepositInfoList(request);

        return deduplicateByAccountNumber(
                response.rec().list().stream()
                        .map(this::toInfo)
                        .toList()
        );
    }

    private DepositAccountAssetInfo toInfo(DepositInfo info) {
        return new DepositAccountAssetInfo(
                info.accountNo(),
                info.accountName(),
                Long.parseLong(info.depositBalance()),
                parseInterestRate(info.interestRate())
        );
    }

    private Integer parseInterestRate(String interestRate) {
        return (int) Double.parseDouble(interestRate);
    }

    private List<DepositAccountAssetInfo> deduplicateByAccountNumber(Collection<DepositAccountAssetInfo> infos) {
        Map<String, DepositAccountAssetInfo> map = new LinkedHashMap<>();

        for (DepositAccountAssetInfo info : infos) {
            map.putIfAbsent(info.accountNumber(), info);
        }

        return List.copyOf(map.values());
    }
}
