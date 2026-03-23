package site.yongdonfarm.deposit.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.deposit.dto.response.DepositTermsResponse;
import site.yongdonfarm.deposit.entity.ChildDeposit;
import site.yongdonfarm.deposit.entity.Deposit;
import site.yongdonfarm.deposit.repository.ChildDepositRepository;
import site.yongdonfarm.deposit.repository.DepositRepository;

import java.time.format.DateTimeFormatter;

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
}
