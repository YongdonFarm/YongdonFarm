package site.yongdonfarm.deposit.repository;

import site.yongdonfarm.credit.dto.response.CreditEventInfo;

import java.util.List;

public interface ChildDepositRepositoryCustom {
    List<CreditEventInfo> findCreditEventInfosByChildDepositIds(List<Long> childDepositIds);
}
