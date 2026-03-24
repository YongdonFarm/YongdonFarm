package site.yongdonfarm.saving.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.demand_deposit.dto.DemandDepositInfo;
import site.yongdonfarm.demand_deposit.reader.DemandDepositReader;
import site.yongdonfarm.external.ssafy.client.SsafySavingClient;
import site.yongdonfarm.external.ssafy.dto.response.saving.CreateSavingAccountResponse;
import site.yongdonfarm.external.ssafy.dto.response.saving.InquireSavingAccountListResponse;
import site.yongdonfarm.external.ssafy.dto.response.saving.InquireSavingProductsResponse;
import site.yongdonfarm.external.ssafy.dto.response.saving.payload.InquireSavingAccountListRec;
import site.yongdonfarm.external.ssafy.dto.response.saving.payload.InquireSavingProductsRec;
import site.yongdonfarm.external.ssafy.factory.SsafySavingRequestFactory;
import site.yongdonfarm.saving.dto.request.CreateSavingRequest;
import site.yongdonfarm.saving.dto.request.TerminateSavingRequest;
import site.yongdonfarm.saving.dto.response.*;
import site.yongdonfarm.saving.entity.ChildSaving;
import site.yongdonfarm.saving.entity.Saving;
import site.yongdonfarm.saving.entity.SavingStatus;
import site.yongdonfarm.saving.repository.ChildSavingRepository;
import site.yongdonfarm.saving.repository.SavingRepository;
import site.yongdonfarm.user.entity.User;
import site.yongdonfarm.user.repository.UserRepository;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class SavingsService {
    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ofPattern("yyyy.MM.dd");
    private static final DateTimeFormatter SSAFY_DATE_FORMATTER = DateTimeFormatter.ofPattern("yyyyMMdd");

    private final SavingRepository savingRepository;
    private final ChildSavingRepository childSavingRepository;
    private final UserRepository userRepository;
    private final DemandDepositReader demandDepositReader;
    private final SsafySavingClient ssafySavingClient;
    private final SsafySavingRequestFactory ssafySavingRequestFactory;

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

        childSaving.terminate();
    }

    @Transactional
    public void createSaving(Long userId, CreateSavingRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new GlobalException(ErrorCode.USER_NOT_FOUND));

        Saving saving = savingRepository.findById(request.productId())
                .orElseThrow(() -> new GlobalException(ErrorCode.SAVING_NOT_FOUND));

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

    public SavingProductListResponse getSavings(Long cursor, int size) {
        List<SavingProductInfo> infos = savingRepository.findSavingProductInfos(cursor, size);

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
                        info.rate()
                ))
                .toList();

        return new SavingProductListResponse(
                String.valueOf(savingRepository.count()),
                String.valueOf(productList.size()),
                hasNext,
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
}
