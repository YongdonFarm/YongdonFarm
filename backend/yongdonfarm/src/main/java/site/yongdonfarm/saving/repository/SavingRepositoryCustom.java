package site.yongdonfarm.saving.repository;

import site.yongdonfarm.saving.dto.response.SavingProductInfo;
import site.yongdonfarm.saving.entity.Saving;

import java.util.List;

public interface SavingRepositoryCustom {
    List<SavingProductInfo> findSavingProductInfos(
            Long userId,
            Boolean availableCursor,
            Long productIdCursor,
            int size
    );

    Long countAvailableSavings(Long userId);
    Saving findSavingById(Long productId);

    Long countAvailableSavings(Long userId);
}
