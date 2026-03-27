package site.yongdonfarm.user.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import site.yongdonfarm.user.entity.Child;

import java.util.Optional;

public interface ChildRepository extends JpaRepository<Child, Long>, ChildRepositoryCustom{
    boolean existsByIdAndParent_Id(Long childId, Long parentId);
    Optional<Child> findByIdAndParent_Id(Long childId, Long parentId);
}
