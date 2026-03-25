package site.yongdonfarm.loan.repository;

import site.yongdonfarm.credit.dto.response.CreditEventInfo;
import site.yongdonfarm.loan.dto.response.UserLoanItem;
import site.yongdonfarm.loan.dto.response.WaitLoanItem;

import java.util.List;

public interface ChildLoanRepositoryCustom {
    Long sumRemainingAmountByChildId(Long childId);
    List<CreditEventInfo> findCreditEventInfosByChildLoanIds(List<Long> childLoanIds);
    List<UserLoanItem> findUserLoansByChildId(Long childId);
    List<WaitLoanItem> findWaitLoansByChildId(Long childId);
}
