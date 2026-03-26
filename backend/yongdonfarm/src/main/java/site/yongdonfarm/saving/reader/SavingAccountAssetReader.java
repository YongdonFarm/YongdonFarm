package site.yongdonfarm.saving.reader;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import site.yongdonfarm.external.ssafy.client.SsafySavingClient;
import site.yongdonfarm.external.ssafy.dto.request.saving.InquireSavingAccountListRequest;
import site.yongdonfarm.external.ssafy.dto.response.saving.InquireSavingAccountListResponse;
import site.yongdonfarm.external.ssafy.dto.response.saving.payload.InquireSavingAccountListRec;
import site.yongdonfarm.external.ssafy.factory.SsafySavingRequestFactory;
import site.yongdonfarm.saving.dto.response.SavingAccountAssetInfo;

import java.util.Collection;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class SavingAccountAssetReader {

    private final SsafySavingClient ssafySavingClient;
    private final SsafySavingRequestFactory ssafySavingRequestFactory;

    public List<SavingAccountAssetInfo> inquire(String userKey) {
        InquireSavingAccountListRequest request =
                ssafySavingRequestFactory.inquireSavingAccountList(userKey);

        InquireSavingAccountListResponse response =
                ssafySavingClient.inquireSavingAccountList(request);

        return deduplicateByAccountNumber(
                response.rec().list().stream()
                        .map(this::toInfo)
                        .toList()
        );
    }

    private SavingAccountAssetInfo toInfo(InquireSavingAccountListRec info) {
        return new SavingAccountAssetInfo(
                info.accountNo(),
                info.accountName(),
                Long.parseLong(info.totalBalance()),
                parseInterestRate(info.interestRate())
        );
    }

    private Integer parseInterestRate(String interestRate) {
        return (int) Double.parseDouble(interestRate);
    }

    private List<SavingAccountAssetInfo> deduplicateByAccountNumber(Collection<SavingAccountAssetInfo> infos) {
        Map<String, SavingAccountAssetInfo> map = new LinkedHashMap<>();

        for (SavingAccountAssetInfo info : infos) {
            map.putIfAbsent(info.accountNumber(), info);
        }

        return List.copyOf(map.values());
    }
}
