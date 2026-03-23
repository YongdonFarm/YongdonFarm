package site.yongdonfarm.demand_deposit.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.demand_deposit.dto.request.DemandDepositBalanceRequest;
import site.yongdonfarm.demand_deposit.dto.response.DemandDepositBalanceResponse;
import site.yongdonfarm.demand_deposit.reader.DemandDepositBalanceReader;
import site.yongdonfarm.user.entity.User;
import site.yongdonfarm.user.repository.UserRepository;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DemandDepositService {

    private final DemandDepositBalanceReader demandDepositBalanceReader;
    private final UserRepository userRepository;

    public DemandDepositBalanceResponse inquireBalance(Long userId, DemandDepositBalanceRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new GlobalException(ErrorCode.USER_NOT_FOUND));

        return demandDepositBalanceReader.read(
                user.getUserKey(),
                request.accountNumber()
        );
    }
}
