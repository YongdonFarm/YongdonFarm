package site.yongdonfarm.deposit.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import site.yongdonfarm.deposit.entity.ChildDeposit;
import site.yongdonfarm.loan.repository.ChildLoanRepositoryCustom;

import java.util.Optional;

public interface ChildDepositRepository extends JpaRepository<ChildDeposit, Long>, ChildDepositRepositoryCustom {
    Optional<ChildDeposit> findByChildIdAndDepositId(Long childId, Long depositId);
}
