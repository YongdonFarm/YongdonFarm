package site.yongdonfarm.deposit.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import site.yongdonfarm.deposit.entity.Deposit;

public interface DepositRepository extends JpaRepository<Deposit, Long>, DepositRepositoryCustom {
}
