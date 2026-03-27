package site.yongdonfarm.saving.repository;

import site.yongdonfarm.saving.dto.response.SavingProductInfo;
import site.yongdonfarm.saving.entity.Saving;

import java.util.List;

public interface SavingRepositoryCustom {
    List<SavingProductInfo> findSavingProductInfos(Long userId, Long cursor, int size);
    Saving findSavingById(Long productId);

    Long countAvailableSavings(Long userId);
}
