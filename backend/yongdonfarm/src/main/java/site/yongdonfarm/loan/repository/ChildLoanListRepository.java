package site.yongdonfarm.loan.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import site.yongdonfarm.loan.entity.ChildLoanList;

public interface ChildLoanListRepository extends JpaRepository<ChildLoanList, Long>, ChildLoanListRepositoryCustom {
}
