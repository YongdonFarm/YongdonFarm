package site.yongdonfarm.demand_deposit.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.demand_deposit.dto.DemandDepositInfo;
import site.yongdonfarm.demand_deposit.dto.request.TransactionSearchRequest;
import site.yongdonfarm.demand_deposit.dto.response.TransactionItemResponse;
import site.yongdonfarm.demand_deposit.dto.response.TransactionSearchResponse;
import site.yongdonfarm.demand_deposit.reader.DemandDepositReader;
import site.yongdonfarm.demand_deposit.reader.DemandDepositTransactionReader;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.InquireTransactionHistoryListResponse;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload.InquireTransactionHistoryRec;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class DemandDepositTransactionSearchService {
    private static final DateTimeFormatter TRADE_AT_FORMATTER =
            DateTimeFormatter.ofPattern("yyyyMMddHHmmss");
    private static final DateTimeFormatter SSAFY_DATE_FORMAT =
            DateTimeFormatter.BASIC_ISO_DATE;

    private final DemandDepositReader demandDepositReader;
    private final DemandDepositTransactionReader demandDepositTransactionReader;

    public TransactionSearchResponse search(AuthenticatedUser user, TransactionSearchRequest request) {
        validateDateRange(request.dateFrom(), request.dateTo());

        String userKey = user.userKey();

        DemandDepositInfo demandDepositInfo = demandDepositReader.read(userKey);

        InquireTransactionHistoryListResponse response =
                demandDepositTransactionReader.read(
                        userKey,
                        demandDepositInfo.accountNumber(),
                        request.dateFrom().format(SSAFY_DATE_FORMAT),
                        request.dateTo().format(SSAFY_DATE_FORMAT),
                        request.type(),
                        request.sort()
                );

        List<TransactionItemResponse> transactions = new ArrayList<>();

        for (InquireTransactionHistoryRec rec : response.rec().list()) {
            transactions.add(new TransactionItemResponse(
                    Long.parseLong(rec.transactionUniqueNo()),
                    parseTradeAt(rec.transactionDate(), rec.transactionTime()),
                    parseAmount(rec),
                    Long.parseLong(rec.transactionAfterBalance()),
                    rec.transactionSummary()
            ));
        }

        return new TransactionSearchResponse(
                demandDepositInfo.accountNumber(),
                transactions
        );
    }

    private LocalDateTime parseTradeAt(String transactionDate, String transactionTime) {
        return LocalDateTime.parse(
                transactionDate + transactionTime,
                TRADE_AT_FORMATTER
        );
    }

    private long parseAmount(InquireTransactionHistoryRec rec) {
        long amount = Long.parseLong(rec.transactionBalance());
        return "2".equals(rec.transactionType()) ? -amount : amount;
    }

    private void validateDateRange(LocalDate from, LocalDate to) {
        if (from.isAfter(to)) {
            throw new GlobalException(ErrorCode.INVALID_DATE_RANGE);
        }
    }
}
