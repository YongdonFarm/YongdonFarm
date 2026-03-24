package site.yongdonfarm.user.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import site.yongdonfarm.user.entity.Child;

import java.util.Optional;

public interface ChildRepository extends JpaRepository<Child, Long> {
    Optional<Child> findByIdAndParentId(Long childId, Long parentId);
}
