package site.yongdonfarm.loan.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import site.yongdonfarm.loan.entity.ChildLoanStatusHistory;

public interface ChildLoanStatusHistoryRepository extends JpaRepository<ChildLoanStatusHistory, Long> {
}
