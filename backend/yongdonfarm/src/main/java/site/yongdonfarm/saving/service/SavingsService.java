package site.yongdonfarm.saving.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.saving.dto.response.*;
import site.yongdonfarm.saving.entity.ChildSaving;
import site.yongdonfarm.saving.entity.Saving;
import site.yongdonfarm.saving.repository.ChildSavingRepository;
import site.yongdonfarm.saving.repository.SavingRepository;

import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class SavingsService {
    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ofPattern("yyyy.MM.dd");

    private final SavingRepository savingRepository;
    private final ChildSavingRepository childSavingRepository;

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
