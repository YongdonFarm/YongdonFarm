package site.yongdonfarm.saving.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import site.yongdonfarm.saving.entity.Saving;

public interface SavingRepository extends JpaRepository<Saving, Long>, SavingRepositoryCustom{
}
