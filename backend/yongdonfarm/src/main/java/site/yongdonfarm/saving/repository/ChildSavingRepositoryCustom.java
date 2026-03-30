package site.yongdonfarm.saving.repository;

import site.yongdonfarm.credit.dto.response.CreditEventInfo;

import java.util.List;

public interface ChildSavingRepositoryCustom {
    List<CreditEventInfo> findCreditEventInfosByChildSavingIds(List<Long> childSavingIds);
}
