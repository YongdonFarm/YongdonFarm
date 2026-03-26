package site.yongdonfarm.loan.repository;

import site.yongdonfarm.loan.dto.LoanTransactionQueryCondition;
import site.yongdonfarm.loan.entity.ChildLoanList;

import java.util.List;

public interface ChildLoanListRepositoryCustom {
    List<ChildLoanList> searchByCondition(LoanTransactionQueryCondition condition);
}
