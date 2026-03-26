package site.yongdonfarm.loan.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import site.yongdonfarm.loan.entity.ChildLoanStatusHistory;
import site.yongdonfarm.loan.entity.LoanStatus;

import java.util.Optional;

public interface ChildLoanStatusHistoryRepository extends JpaRepository<ChildLoanStatusHistory, Long> {
    Optional<ChildLoanStatusHistory> findFirstByChildLoanIdAndCurrStatusOrderByCreatedAtAsc(
            Long childLoanId,
            LoanStatus currStatus
    );

}
