package site.yongdonfarm.deposit.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.credit.component.CreditScoreAppender;
import site.yongdonfarm.credit.entity.EventType;
import site.yongdonfarm.demand_deposit.dto.DemandDepositInfo;
import site.yongdonfarm.demand_deposit.reader.DemandDepositReader;
import site.yongdonfarm.demand_deposit.reader.DemandDepositTransactionReader;
import site.yongdonfarm.deposit.dto.request.CreateDepositRequest;
import site.yongdonfarm.deposit.dto.request.TerminateDepositRequest;
import site.yongdonfarm.deposit.dto.response.*;
import site.yongdonfarm.deposit.entity.ChildDeposit;
import site.yongdonfarm.deposit.entity.Deposit;
import site.yongdonfarm.deposit.entity.DepositStatus;
import site.yongdonfarm.deposit.repository.ChildDepositRepository;
import site.yongdonfarm.deposit.repository.DepositRepository;
import site.yongdonfarm.external.ssafy.client.SsafyDepositClient;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload.InquireTransactionHistoryRec;
import site.yongdonfarm.external.ssafy.dto.response.deposit.CreateDepositAccountResponse;
import site.yongdonfarm.external.ssafy.dto.response.deposit.InquireDepositInfoListResponse;
import site.yongdonfarm.external.ssafy.dto.response.deposit.InquireDepositPaymentResponse;
import site.yongdonfarm.external.ssafy.dto.response.deposit.InquireDepositProductsResponse;
import site.yongdonfarm.external.ssafy.dto.response.deposit.payload.DepositInfo;
import site.yongdonfarm.external.ssafy.dto.response.deposit.payload.InquireDepositPaymentRec;
import site.yongdonfarm.external.ssafy.dto.response.deposit.payload.InquireDepositProductsRec;
import site.yongdonfarm.external.ssafy.factory.SsafyDepositRequestFactory;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.entity.User;
import site.yongdonfarm.user.repository.ChildRepository;
import site.yongdonfarm.user.repository.UserRepository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;


@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DepositService {
    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ofPattern("yyyy.MM.dd");
    private static final DateTimeFormatter SSAFY_DATE_FORMATTER = DateTimeFormatter.ofPattern("yyyyMMdd");

    private static final DateTimeFormatter TRADE_AT_FORMATTER =
            DateTimeFormatter.ofPattern("yyyyMMddHHmmss");

    private final ChildRepository childRepository;
    private final CreditScoreAppender creditScoreAppender;

    private List<DepositTransactionItemResponse> mapDepositTransactions(InquireDepositPaymentRec rec) {
        if (rec == null) {
            return List.of();
        }
        DepositTransactionItemResponse transaction = new DepositTransactionItemResponse(
                Long.parseLong(rec.paymentUniqueNo()),
                parseTradeAt(rec.paymentDate(), rec.paymentTime()),
                Long.parseLong(rec.paymentBalance()),
                0L,
                "(예금) : 납입"
        );
        return List.of(transaction);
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

    private final DepositRepository depositRepository;
    private final ChildDepositRepository childDepositRepository;
    private final UserRepository userRepository;
    private final DemandDepositReader demandDepositReader;
    private final SsafyDepositClient ssafyDepositClient;
    private final SsafyDepositRequestFactory ssafyDepositRequestFactory;
    private final DemandDepositTransactionReader demandDepositTransactionReader;

    @Transactional(readOnly = true)
    public SearchDepositTransactionResponse searchDepositTransactions(Long userId, Long depositId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new GlobalException(ErrorCode.USER_NOT_FOUND));

        Deposit deposit = depositRepository.findById(depositId)
                .orElseThrow(() -> new GlobalException(ErrorCode.DEPOSIT_NOT_FOUND));

        InquireDepositInfoListResponse depositInfoListResponse =
                ssafyDepositClient.inquireDepositInfoList(
                        ssafyDepositRequestFactory.inquireDepositInfoList(user.getUserKey())
                );

        DepositInfo matchedDepositAccount = depositInfoListResponse.rec().list().stream()
                .filter(account -> deposit.getName().equals(account.accountName()))
                .findFirst()
                .orElseThrow(() -> new GlobalException(ErrorCode.DEPOSIT_ACCOUNT_NOT_FOUND));

        InquireDepositPaymentResponse response =
                ssafyDepositClient.inquireDepositPayment(
                        ssafyDepositRequestFactory.inquireDepositPayment(
                                user.getUserKey(),
                                matchedDepositAccount.accountNo()
                        )
                );

        List<DepositTransactionItemResponse> transactions = mapDepositTransactions(response.rec());

        return new SearchDepositTransactionResponse(
                matchedDepositAccount.accountNo(),
                transactions
        );
    }

    @Transactional
    public void terminateDeposit(Long userId, TerminateDepositRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new GlobalException(ErrorCode.USER_NOT_FOUND));

        Deposit deposit = depositRepository.findById(request.productId())
                .orElseThrow(() -> new GlobalException(ErrorCode.DEPOSIT_NOT_FOUND));

        InquireDepositInfoListResponse depositInfoListResponse =
                ssafyDepositClient.inquireDepositInfoList(
                        ssafyDepositRequestFactory.inquireDepositInfoList(user.getUserKey())
                );

        DepositInfo matchedDepositAccount = depositInfoListResponse.rec().list().stream()
                .filter(account -> deposit.getName().equals(account.accountName()))
                .findFirst()
                .orElseThrow(() -> new GlobalException(ErrorCode.DEPOSIT_ACCOUNT_NOT_FOUND));

        ssafyDepositClient.deleteDepositAccount(
                ssafyDepositRequestFactory.deleteDepositAccount(
                        user.getUserKey(),
                        matchedDepositAccount.accountNo()
                )
        );

        ChildDeposit childDeposit = childDepositRepository.findByChildIdAndDepositIdAndStatus(
                        user.getId(),
                        deposit.getId(),
                        DepositStatus.ACTIVE
                )
                .orElseThrow(() -> new GlobalException(ErrorCode.ACTIVE_CHILD_DEPOSIT_NOT_FOUND));

        Child child = childRepository.findById(userId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_NOT_FOUND));

        if (LocalDate.now().isBefore(childDeposit.getEndDate())) {
            childDeposit.terminate();
            creditScoreAppender.append(
                    child,
                    deposit.getDecrease(),
                    EventType.DEPOSIT,
                    childDeposit.getId()
            );
            return;
        }

        childDeposit.complete();
        creditScoreAppender.append(
                child,
                deposit.getIncrease(),
                EventType.DEPOSIT,
                childDeposit.getId()
        );
    }


    @Transactional
    public void createDeposit(Long userId, CreateDepositRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new GlobalException(ErrorCode.USER_NOT_FOUND));

        Child child = childRepository.findById(userId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_NOT_FOUND));

        Deposit deposit = depositRepository.findById(request.productId())
                .orElseThrow(() -> new GlobalException(ErrorCode.DEPOSIT_NOT_FOUND));

        validateCreditScore(child.getCreditScore(), deposit.getMinCreditScore());
        validateInitialAmount(request.initialAmount(), deposit);

        boolean alreadyJoined = childDepositRepository.existsByChildIdAndDepositIdAndStatus(
                user.getId(),
                deposit.getId(),
                DepositStatus.ACTIVE
        );

        if (alreadyJoined) {
            throw new GlobalException(ErrorCode.DUPLICATE_ACTIVE_DEPOSIT);
        }

        InquireDepositProductsResponse productsResponse =
                ssafyDepositClient.inquireDepositProducts(
                        ssafyDepositRequestFactory.inquireDepositProducts()
                );

        InquireDepositProductsRec matchedProduct = productsResponse.rec().stream()
                .filter(product -> deposit.getName().equals(product.accountName()))
                .findFirst()
                .orElseThrow(() -> new GlobalException(ErrorCode.DEPOSIT_PRODUCT_MATCH_NOT_FOUND));

        DemandDepositInfo demandDepositInfo = demandDepositReader.read(user.getUserKey());

        CreateDepositAccountResponse createResponse =
                ssafyDepositClient.createDepositAccount(
                        ssafyDepositRequestFactory.createDepositAccount(
                                user.getUserKey(),
                                demandDepositInfo.accountNumber(),
                                matchedProduct.accountTypeUniqueNo(),
                                String.valueOf(request.initialAmount())
                        )
                );

        LocalDate startDate = LocalDate.parse(createResponse.rec().accountCreateDate(), SSAFY_DATE_FORMATTER);
        LocalDate endDate = LocalDate.parse(createResponse.rec().accountExpiryDate(), SSAFY_DATE_FORMATTER);

        ChildDeposit childDeposit = ChildDeposit.createChildDeposit(
                user,
                deposit.getId(),
                startDate,
                endDate,
                Math.toIntExact(request.initialAmount()),
                null,
                request.signImageUrl()
        );

        childDepositRepository.save(childDeposit);
    }


    public DepositTermsResponse getDepositTerms(Long userId, Long depositId) {
        Deposit deposit = depositRepository.findById(depositId)
                .orElseThrow(() -> new GlobalException(ErrorCode.DEPOSIT_NOT_FOUND));

        ChildDeposit childDeposit = childDepositRepository.findByChildIdAndDepositId(userId, depositId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_DEPOSIT_NOT_FOUND));

        return new DepositTermsResponse(
                deposit.getTerms(),
                childDeposit.getCreatedAt().format(DATE_FORMATTER),
                childDeposit.getSignImageUrl()
        );
    }

    public DepositProductListResponse getDeposits(Long userId, String cursor, int size) {
        ProductCursor parsedCursor = parseCursor(cursor);

        List<DepositProductInfo> infos = depositRepository.findDepositProductInfos(
                userId,
                parsedCursor.available(),
                parsedCursor.productId(),
                size
        );

        boolean hasNext = infos.size() > size;

        if (hasNext) {
            infos = infos.subList(0, size);
        }

        List<DepositProductResponse> productList = infos.stream()
                .map(info -> new DepositProductResponse(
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

        Long totalCount = depositRepository.countAvailableDeposits(userId);

        return new DepositProductListResponse(
                String.valueOf(totalCount),
                String.valueOf(productList.size()),
                hasNext,
                buildNextCursor(infos, hasNext),
                productList
        );
    }

    public DepositProductDetailResponse getDepositProductDetail(Long productId) {
        Deposit deposit = depositRepository.findDepositById(productId);

        if (deposit == null) {
            throw new GlobalException(ErrorCode.DEPOSIT_NOT_FOUND);
        }

        return new DepositProductDetailResponse(
                deposit.getId(),
                deposit.getName(),
                deposit.getDescription(),
                deposit.getRate(),
                deposit.getPeriod(),
                deposit.getMinAmount().longValue(),
                deposit.getMaxAmount().longValue(),
                deposit.getDepositFeat(),
                deposit.getMinCreditScore(),
                deposit.getContent(),
                deposit.getInterestMethodDescription(),
                deposit.getIncrease()
        );
    }

    public DepositProductTermsResponse getDepositProductTerms(Long productId) {
        Deposit deposit = depositRepository.findDepositById(productId);

        if (deposit == null) {
            throw new GlobalException(ErrorCode.DEPOSIT_NOT_FOUND);
        }

        return new DepositProductTermsResponse(
                deposit.getId(),
                deposit.getTerms()
        );
    }

    private void validateInitialAmount(Long initialAmount, Deposit deposit) {
        if (initialAmount < deposit.getMinAmount() || initialAmount > deposit.getMaxAmount()) {
            throw new GlobalException(ErrorCode.INVALID_DEPOSIT_AMOUNT_RANGE);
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

    private String buildNextCursor(List<DepositProductInfo> infos, boolean hasNext) {
        if (!hasNext || infos.isEmpty()) {
            return null;
        }

        DepositProductInfo last = infos.get(infos.size() - 1);
        return last.available() + ":" + last.productId();
    }

    private record ProductCursor(Boolean available, Long productId) {
    }
}
