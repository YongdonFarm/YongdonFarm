package site.yongdonfarm.saving.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import site.yongdonfarm.saving.entity.ChildSaving;
import site.yongdonfarm.saving.entity.SavingStatus;

import java.util.List;
import java.util.Optional;

public interface ChildSavingRepository extends JpaRepository<ChildSaving, Long>, ChildSavingRepositoryCustom {
    Optional<ChildSaving> findByChildIdAndSavingId(Long childId, Long savingId);
    Optional<ChildSaving> findByChildIdAndSavingIdAndStatus(Long childId, Long savingId, SavingStatus status);
    boolean existsByChildIdAndSavingIdAndStatus(Long childId, Long savingId, SavingStatus status);

    List<ChildSaving> findAllByChildIdAndStatus(Long childId, SavingStatus status);
}
