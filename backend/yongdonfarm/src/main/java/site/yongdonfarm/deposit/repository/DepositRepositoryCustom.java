package site.yongdonfarm.deposit.repository;

import site.yongdonfarm.deposit.dto.response.DepositProductInfo;
import site.yongdonfarm.deposit.entity.Deposit;

import java.util.List;

public interface DepositRepositoryCustom {
    List<DepositProductInfo> findDepositProductInfos(
            Long userId,
            Boolean availableCursor,
            Long productIdCursor,
            int size
    );

    Long countAvailableDeposits(Long userId);


    Deposit findDepositById(Long productId);
}
