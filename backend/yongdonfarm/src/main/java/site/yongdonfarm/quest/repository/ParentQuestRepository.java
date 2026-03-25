package site.yongdonfarm.quest.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import site.yongdonfarm.quest.entity.ParentQuest;

import java.util.Optional;

public interface ParentQuestRepository extends JpaRepository<ParentQuest, Long>, ParentQuestRepositoryCustom {
    Optional<ParentQuest> findByIdAndParentId(Long questId, Long parentId);
}
