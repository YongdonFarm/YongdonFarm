package site.yongdonfarm.saving.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import site.yongdonfarm.saving.entity.ChildSaving;

public interface ChildSavingRepository extends JpaRepository<ChildSaving, Long>, ChildSavingRepositoryCustom {
}
