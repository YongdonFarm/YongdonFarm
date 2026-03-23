package site.yongdonfarm.deposit.repository;

import site.yongdonfarm.deposit.dto.response.DepositProductDetailResponse;
import site.yongdonfarm.deposit.dto.response.DepositProductInfo;

import java.util.List;

public interface DepositRepositoryCustom {
    List<DepositProductInfo> findDepositProductInfos(Long cursor, int size);
    DepositProductDetailResponse findDepositProductDetail(Long productId);
}
