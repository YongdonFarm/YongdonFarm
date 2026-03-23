package site.yongdonfarm.deposit.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.deposit.dto.response.*;
import site.yongdonfarm.deposit.entity.ChildDeposit;
import site.yongdonfarm.deposit.entity.Deposit;
import site.yongdonfarm.deposit.repository.ChildDepositRepository;
import site.yongdonfarm.deposit.repository.DepositRepository;

import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DepositService {
    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ofPattern("yyyy.MM.dd");

    private final DepositRepository depositRepository;
    private final ChildDepositRepository childDepositRepository;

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

    public DepositProductListResponse getDeposits(Long cursor, int size) {
        List<DepositProductInfo> infos = depositRepository.findDepositProductInfos(cursor, size);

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
                        info.rate()
                ))
                .toList();

        return new DepositProductListResponse(
                String.valueOf(depositRepository.count()),
                String.valueOf(productList.size()),
                hasNext,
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
}
