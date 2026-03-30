package site.yongdonfarm.loan.repository;

import site.yongdonfarm.credit.dto.response.CreditEventInfo;
import site.yongdonfarm.loan.dto.response.UserLoanItem;
import site.yongdonfarm.loan.dto.response.WaitLoanItem;
import site.yongdonfarm.loan.entity.ChildLoan;

import java.util.List;
import java.util.Optional;

public interface ChildLoanRepositoryCustom {
    Long sumRemainingAmountByChildId(Long childId);
    List<CreditEventInfo> findCreditEventInfosByChildLoanIds(List<Long> childLoanIds);
    List<UserLoanItem> findUserLoansByChildId(Long childId);
    List<WaitLoanItem> findWaitLoansByChildId(Long childId);
    Optional<ChildLoan> findDetailById(Long childLoanId);

    List<ChildLoan> findAssetActiveLoansByChildId(Long childId);
    List<ChildLoan> findAssetPendingLoansByChildId(Long childId);
}
