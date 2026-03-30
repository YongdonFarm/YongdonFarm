package site.yongdonfarm.saving.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.credit.component.CreditScoreAppender;
import site.yongdonfarm.credit.entity.EventType;
import site.yongdonfarm.demand_deposit.dto.DemandDepositInfo;
import site.yongdonfarm.demand_deposit.reader.DemandDepositReader;
import site.yongdonfarm.external.ssafy.client.SsafySavingClient;
import site.yongdonfarm.external.ssafy.dto.response.saving.CreateSavingAccountResponse;
import site.yongdonfarm.external.ssafy.dto.response.saving.InquireSavingAccountListResponse;
import site.yongdonfarm.external.ssafy.dto.response.saving.InquireSavingPaymentResponse;
import site.yongdonfarm.external.ssafy.dto.response.saving.InquireSavingProductsResponse;
import site.yongdonfarm.external.ssafy.dto.response.saving.payload.InquireSavingAccountListRec;
import site.yongdonfarm.external.ssafy.dto.response.saving.payload.InquireSavingPaymentRec;
import site.yongdonfarm.external.ssafy.dto.response.saving.payload.InquireSavingProductsRec;
import site.yongdonfarm.external.ssafy.dto.response.saving.payload.SavingPaymentInfo;
import site.yongdonfarm.external.ssafy.factory.SsafySavingRequestFactory;
import site.yongdonfarm.saving.dto.request.CreateSavingRequest;
import site.yongdonfarm.saving.dto.request.SearchSavingTransactionRequest;
import site.yongdonfarm.saving.dto.request.TerminateSavingRequest;
import site.yongdonfarm.saving.dto.response.*;
import site.yongdonfarm.saving.entity.*;
import site.yongdonfarm.saving.repository.ChildSavingRepository;
import site.yongdonfarm.saving.repository.SavingRepository;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.entity.User;
import site.yongdonfarm.user.repository.ChildRepository;
import site.yongdonfarm.user.repository.UserRepository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class SavingsService {
    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ofPattern("yyyy.MM.dd");
    private static final DateTimeFormatter SSAFY_DATE_FORMATTER = DateTimeFormatter.ofPattern("yyyyMMdd");
    private static final DateTimeFormatter TRADE_AT_FORMATTER = DateTimeFormatter.ofPattern("yyyyMMddHHmmss");

    private final SavingRepository savingRepository;
    private final ChildSavingRepository childSavingRepository;
    private final UserRepository userRepository;
    private final DemandDepositReader demandDepositReader;
    private final SsafySavingClient ssafySavingClient;
    private final SsafySavingRequestFactory ssafySavingRequestFactory;
    private final ChildRepository childRepository;
    private final CreditScoreAppender creditScoreAppender;

    private List<SavingTransactionItemResponse> mapSavingTransactions(
            InquireSavingPaymentRec rec,
            LocalDate dateFrom,
            LocalDate dateTo
    ) {
        if (rec == null || rec.paymentInfo() == null || rec.paymentInfo().isEmpty()) {
            return List.of();
        }

        List<SavingPaymentInfo> sortedPaymentInfos = rec.paymentInfo().stream()
                .filter(paymentInfo -> isWithinDateRange(paymentInfo, dateFrom, dateTo))
                .sorted(Comparator.comparing(this::parseTradeAt))
                .toList();

        List<SavingTransactionItemResponse> transactions = new ArrayList<>();
        long runningBalance = 0L;
        long transactionId = 1L;

        for (SavingPaymentInfo paymentInfo : sortedPaymentInfos) {
            long amount = parseAmount(paymentInfo);
            runningBalance += amount;

            transactions.add(new SavingTransactionItemResponse(
                    transactionId++,
                    parseTradeAt(paymentInfo),
                    amount,
                    runningBalance,
                    buildDescription(paymentInfo)
            ));
        }

        return transactions;
    }

    private boolean isWithinDateRange(
            SavingPaymentInfo paymentInfo,
            LocalDate dateFrom,
            LocalDate dateTo
    ) {
        LocalDate paymentDate = LocalDate.parse(paymentInfo.paymentDate(), SSAFY_DATE_FORMATTER);
        return !paymentDate.isBefore(dateFrom) && !paymentDate.isAfter(dateTo);
    }

    private LocalDateTime parseTradeAt(SavingPaymentInfo paymentInfo) {
        return LocalDateTime.parse(
                paymentInfo.paymentDate() + paymentInfo.paymentTime(),
                TRADE_AT_FORMATTER
        );
    }

    private long parseAmount(SavingPaymentInfo paymentInfo) {
        return Long.parseLong(paymentInfo.paymentBalance());
    }

    private String buildDescription(SavingPaymentInfo paymentInfo) {
        if (paymentInfo.failureReason() != null && !paymentInfo.failureReason().isBlank()) {
            return "(적금) : 출금(" + paymentInfo.failureReason() + ")";
        }
        return "(적금) : 입금";
    }

    private void validateDateRange(LocalDate dateFrom, LocalDate dateTo) {
        if (dateFrom.isAfter(dateTo)) {
            throw new GlobalException(ErrorCode.INVALID_DATE_RANGE);
        }
    }

    private List<SavingTransactionItemResponse> filterTransactions(
            List<SavingTransactionItemResponse> transactions,
            SavingTransactionType type
    ) {
        return switch (type) {
            case ALL -> transactions;
            case DEPOSIT -> transactions.stream()
                    .filter(transaction -> transaction.amount() > 0)
                    .toList();
            case WITHDRAW -> transactions.stream()
                    .filter(transaction -> transaction.amount() < 0)
                    .toList();
        };
    }

    public SearchSavingTransactionResponse searchSavingTransactions(
            Long userId,
            Long savingId,
            SearchSavingTransactionRequest request
    ) {
        validateDateRange(request.dateFrom(), request.dateTo());

        User user = getUser(userId);
        Saving saving = getSaving(savingId);
        InquireSavingAccountListRec matchedAccount = getMatchedSavingAccount(user.getUserKey(), saving.getName());

        List<SavingTransactionItemResponse> transactions = getSavingTransactions(
                user.getUserKey(),
                matchedAccount.accountNo(),
                saving.getName(),
                request
        );

        return new SearchSavingTransactionResponse(
                matchedAccount.accountNo(),
                transactions
        );
    }

    private List<SavingTransactionItemResponse> sortTransactions(
            List<SavingTransactionItemResponse> transactions,
            SavingTransactionSort sort
    ) {
        Comparator<SavingTransactionItemResponse> comparator = Comparator
                .comparing(SavingTransactionItemResponse::tradeAt)
                .thenComparing(SavingTransactionItemResponse::transactionId);

        return switch (sort) {
            case LATEST -> transactions.stream()
                    .sorted(comparator.reversed())
                    .toList();
            case OLDEST -> transactions.stream()
                    .sorted(comparator)
                    .toList();
        };
    }

    private User getUser(Long userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new GlobalException(ErrorCode.USER_NOT_FOUND));
    }

    private Saving getSaving(Long savingId) {
        return savingRepository.findById(savingId)
                .orElseThrow(() -> new GlobalException(ErrorCode.SAVING_NOT_FOUND));
    }

    private InquireSavingAccountListRec getMatchedSavingAccount(String userKey, String savingName) {
        InquireSavingAccountListResponse response = ssafySavingClient.inquireSavingAccountList(
                ssafySavingRequestFactory.inquireSavingAccountList(userKey)
        );

        return response.rec().list().stream()
                .filter(account -> savingName.equals(account.accountName()))
                .findFirst()
                .orElseThrow(() -> new GlobalException(ErrorCode.SAVING_ACCOUNT_NOT_FOUND));
    }

    private List<SavingTransactionItemResponse> getSavingTransactions(
            String userKey,
            String accountNo,
            String savingName,
            SearchSavingTransactionRequest request
    ) {
        InquireSavingPaymentResponse response = ssafySavingClient.inquireSavingPayment(
                ssafySavingRequestFactory.inquireSavingPayment(userKey, accountNo)
        );

        SavingTransactionType transactionType = SavingTransactionType.from(request.type());
        SavingTransactionSort transactionSort = SavingTransactionSort.from(request.sort());

        List<SavingTransactionItemResponse> transactions = response.rec().stream()
                .filter(rec -> savingName.equals(rec.accountName()))
                .findFirst()
                .map(rec -> mapSavingTransactions(rec, request.dateFrom(), request.dateTo()))
                .orElse(List.of());

        List<SavingTransactionItemResponse> filteredTransactions =
                filterTransactions(transactions, transactionType);

        return sortTransactions(filteredTransactions, transactionSort);
    }

    @Transactional
    public void terminateSaving(Long userId, TerminateSavingRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new GlobalException(ErrorCode.USER_NOT_FOUND));

        Saving saving = savingRepository.findById(request.productId())
                .orElseThrow(() -> new GlobalException(ErrorCode.SAVING_NOT_FOUND));

        InquireSavingAccountListResponse accountListResponse =
                ssafySavingClient.inquireSavingAccountList(
                        ssafySavingRequestFactory.inquireSavingAccountList(user.getUserKey())
                );

        InquireSavingAccountListRec matchedAccount = accountListResponse.rec().list().stream()
                .filter(account -> saving.getName().equals(account.accountName()))
                .findFirst()
                .orElseThrow(() -> new GlobalException(ErrorCode.SAVING_ACCOUNT_NOT_FOUND));

        ssafySavingClient.deleteSavingAccount(
                ssafySavingRequestFactory.deleteSavingAccount(
                        user.getUserKey(),
                        matchedAccount.accountNo()
                )
        );

        ChildSaving childSaving = childSavingRepository
                .findByChildIdAndSavingIdAndStatus(
                        user.getId(),
                        saving.getId(),
                        SavingStatus.ACTIVE
                )
                .orElseThrow(() -> new GlobalException(ErrorCode.ACTIVE_CHILD_SAVING_NOT_FOUND));

        Child child = childRepository.findById(userId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_NOT_FOUND));

        if (LocalDate.now().isBefore(childSaving.getEndDate())) {
            childSaving.terminate();
            creditScoreAppender.append(
                    child,
                    saving.getDecrease(),
                    EventType.SAVING,
                    childSaving.getId()
            );
            return;
        }

        childSaving.complete();
        creditScoreAppender.append(
                child,
                saving.getIncrease(),
                EventType.SAVING,
                childSaving.getId()
        );
    }

    @Transactional
    public void createSaving(Long userId, CreateSavingRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new GlobalException(ErrorCode.USER_NOT_FOUND));

        Child child = childRepository.findById(userId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_NOT_FOUND));

        Saving saving = savingRepository.findById(request.productId())
                .orElseThrow(() -> new GlobalException(ErrorCode.SAVING_NOT_FOUND));

        validateCreditScore(child.getCreditScore(), saving.getMinCreditScore());
        validateInitialAmount(request.initialAmount(), saving);

        boolean alreadyJoined = childSavingRepository.existsByChildIdAndSavingIdAndStatus(
                user.getId(),
                saving.getId(),
                SavingStatus.ACTIVE
        );

        if (alreadyJoined) {
            throw new GlobalException(ErrorCode.DUPLICATE_ACTIVE_SAVING);
        }

        InquireSavingProductsResponse productsResponse =
                ssafySavingClient.inquireSavingProducts(
                        ssafySavingRequestFactory.inquireSavingProducts()
                );

        InquireSavingProductsRec matchedProduct = productsResponse.rec().stream()
                .filter(product -> saving.getName().equals(product.accountName()))
                .findFirst()
                .orElseThrow(() -> new GlobalException(ErrorCode.SAVING_PRODUCT_MATCH_NOT_FOUND));

        DemandDepositInfo demandDepositInfo = demandDepositReader.read(user.getUserKey());

        CreateSavingAccountResponse createResponse =
                ssafySavingClient.createSavingAccount(
                        ssafySavingRequestFactory.createSavingAccount(
                                user.getUserKey(),
                                matchedProduct.accountTypeUniqueNo(),
                                String.valueOf(request.initialAmount()),
                                demandDepositInfo.accountNumber()
                        )
                );

        LocalDate startDate = LocalDate.parse(createResponse.rec().accountCreateDate(), SSAFY_DATE_FORMATTER);
        LocalDate endDate = LocalDate.parse(createResponse.rec().accountExpiryDate(), SSAFY_DATE_FORMATTER);

        ChildSaving childSaving = ChildSaving.createChildSaving(
                user,
                saving.getId(),
                startDate,
                endDate,
                request.initialAmount(),
                null,
                request.signImageUrl()
        );

        childSavingRepository.save(childSaving);
    }

    public SavingTermsResponse getSavingTerms(Long userId, Long savingId) {
        Saving saving = savingRepository.findById(savingId)
                .orElseThrow(() -> new GlobalException(ErrorCode.SAVING_NOT_FOUND));

        ChildSaving childSaving = childSavingRepository.findByChildIdAndSavingId(userId, savingId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_SAVING_NOT_FOUND));

        return new SavingTermsResponse(
                saving.getTerms(),
                childSaving.getCreatedAt().format(DATE_FORMATTER),
                childSaving.getSignImageUrl()
        );
    }

    public SavingProductListResponse getSavings(Long userId, String cursor, int size) {
        ProductCursor parsedCursor = parseCursor(cursor);

        List<SavingProductInfo> infos = savingRepository.findSavingProductInfos(
                userId,
                parsedCursor.available(),
                parsedCursor.productId(),
                size
        );

        boolean hasNext = infos.size() > size;

        if (hasNext) {
            infos = infos.subList(0, size);
        }

        List<SavingProductResponse> productList = infos.stream()
                .map(info -> new SavingProductResponse(
                        info.productId(),
                        info.name(),
                        info.content(),
                        info.minAmount().longValue(),
                        info.maxAmount().longValue(),
                        info.period(),
                        info.rate(),
                        info.minCreditScore(),
                        info.available()
                ))
                .toList();

        Long totalCount = savingRepository.countAvailableSavings(userId);

        return new SavingProductListResponse(
                String.valueOf(totalCount),
                String.valueOf(productList.size()),
                hasNext,
                buildNextCursor(infos, hasNext),
                productList
        );
    }

    public SavingProductDetailResponse getSavingProductDetail(Long productId) {
        Saving saving = savingRepository.findSavingById(productId);

        if (saving == null) {
            throw new GlobalException(ErrorCode.SAVING_NOT_FOUND);
        }

        return new SavingProductDetailResponse(
                saving.getId(),
                saving.getName(),
                saving.getDescription(),
                saving.getRate(),
                saving.getPeriod(),
                saving.getMinAmount().longValue(),
                saving.getMaxAmount().longValue(),
                saving.getSavingFeat(),
                saving.getMinCreditScore(),
                saving.getContent(),
                saving.getInterestMethodDescription(),
                saving.getIncrease()
        );
    }

    public SavingProductTermsResponse getSavingProductTerms(Long productId) {
        Saving saving = savingRepository.findSavingById(productId);

        if (saving == null) {
            throw new GlobalException(ErrorCode.SAVING_NOT_FOUND);
        }

        return new SavingProductTermsResponse(
                saving.getId(),
                saving.getTerms()
        );
    }

    private void validateInitialAmount(Integer initialAmount, Saving saving) {
        if (initialAmount < saving.getMinAmount() || initialAmount > saving.getMaxAmount()) {
            throw new GlobalException(ErrorCode.INVALID_SAVING_AMOUNT_RANGE);
        }
    }

    private void validateCreditScore(Integer creditScore, Integer minCreditScore) {
        if (creditScore < minCreditScore) {
            throw new GlobalException(ErrorCode.INSUFFICIENT_CREDIT_SCORE);
        }
    }

    private ProductCursor parseCursor(String cursor) {
        if (cursor == null || cursor.isBlank()) {
            return new ProductCursor(null, null);
        }

        String[] parts = cursor.split(":");
        if (parts.length != 2) {
            throw new GlobalException(ErrorCode.INVALID_PAGING_REQUEST);
        }

        if (!"true".equals(parts[0]) && !"false".equals(parts[0])) {
            throw new GlobalException(ErrorCode.INVALID_PAGING_REQUEST);
        }

        try {
            return new ProductCursor(Boolean.parseBoolean(parts[0]), Long.parseLong(parts[1]));
        } catch (NumberFormatException e) {
            throw new GlobalException(ErrorCode.INVALID_PAGING_REQUEST);
        }
    }

    private String buildNextCursor(List<SavingProductInfo> infos, boolean hasNext) {
        if (!hasNext || infos.isEmpty()) {
            return null;
        }

        SavingProductInfo last = infos.get(infos.size() - 1);
        return last.available() + ":" + last.productId();
    }

    private record ProductCursor(Boolean available, Long productId) {
    }
}
