package site.yongdonfarm.loan.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import site.yongdonfarm.loan.entity.ChildLoan;

public interface ChildLoanRepository extends JpaRepository<ChildLoan, Long>, ChildLoanRepositoryCustom {
}
