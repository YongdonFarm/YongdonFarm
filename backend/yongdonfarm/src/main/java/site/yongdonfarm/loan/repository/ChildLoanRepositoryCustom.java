package site.yongdonfarm.loan.repository;

import site.yongdonfarm.credit.dto.response.CreditEventInfo;

import java.util.List;

public interface ChildLoanRepositoryCustom {
    Long sumRemainingAmountByChildId(Long childId);
    List<CreditEventInfo> findCreditEventInfosByChildLoanIds(List<Long> childLoanIds);
}
