package site.yongdonfarm.demand_deposit.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import site.yongdonfarm.demand_deposit.dto.DemandDepositInfo;
import site.yongdonfarm.demand_deposit.reader.DemandDepositReader;
import site.yongdonfarm.demand_deposit.reader.DemandDepositTransactionReader;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.InquireTransactionHistoryListResponse;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload.InquireTransactionHistoryRec;
import site.yongdonfarm.external.ssafy.enums.TransactionFilterType;
import site.yongdonfarm.external.ssafy.enums.TransactionSortType;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;
import site.yongdonfarm.user.entity.User;
import site.yongdonfarm.user.reader.UserReader;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
@RequiredArgsConstructor
public class DemandDepositTransactionHistoryService {

    private static final DateTimeFormatter SSAFY_DATE_FORMATTER = DateTimeFormatter.BASIC_ISO_DATE;

    private final UserReader userReader;
    private final DemandDepositReader demandDepositReader;
    private final DemandDepositTransactionReader demandDepositTransactionReader;

    public List<InquireTransactionHistoryRec> getRecentTransactions(AuthenticatedUser auth) {
        final User user = userReader.read(auth.userId());
        final DemandDepositInfo demandDepositInfo = demandDepositReader.read(user.getUserKey());

        final String startDate = LocalDate.now().minusMonths(1).format(SSAFY_DATE_FORMATTER);
        final String endDate = LocalDate.now().format(SSAFY_DATE_FORMATTER);

        final InquireTransactionHistoryListResponse response = demandDepositTransactionReader.read(
                user.getUserKey(),
                demandDepositInfo.accountNumber(),
                startDate,
                endDate,
                TransactionFilterType.ALL,
                TransactionSortType.LATEST
        );

        if (response == null || response.rec() == null || response.rec().list() == null) {
            return List.of();
        }

        return response.rec().list();
    }
}
