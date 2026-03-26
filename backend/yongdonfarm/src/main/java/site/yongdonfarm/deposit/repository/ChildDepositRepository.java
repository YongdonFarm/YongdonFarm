package site.yongdonfarm.deposit.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import site.yongdonfarm.deposit.entity.ChildDeposit;
import site.yongdonfarm.deposit.entity.DepositStatus;

import java.util.List;
import java.util.Optional;

public interface ChildDepositRepository extends JpaRepository<ChildDeposit, Long>, ChildDepositRepositoryCustom {
    Optional<ChildDeposit> findByChildIdAndDepositId(Long childId, Long depositId);
    boolean existsByChildIdAndDepositIdAndStatus(Long childId, Long depositId, DepositStatus status);
    Optional<ChildDeposit> findByChildIdAndDepositIdAndStatus(Long childId, Long depositId, DepositStatus status);

    List<ChildDeposit> findAllByChildIdAndStatus(Long childId, DepositStatus status);
}
