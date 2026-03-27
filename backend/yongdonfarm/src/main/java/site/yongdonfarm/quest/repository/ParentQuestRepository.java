package site.yongdonfarm.quest.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import site.yongdonfarm.quest.entity.ParentQuest;
import site.yongdonfarm.quest.entity.QuestCategory;

import java.util.List;
import java.util.Optional;

public interface ParentQuestRepository extends JpaRepository<ParentQuest, Long> {
    List<ParentQuest> findAllByChildIdOrderByIdDesc(Long childId);
    List<ParentQuest> findAllByChildIdAndCategoryOrderByIdDesc(
            Long childId,
            QuestCategory category
    );

    Optional<ParentQuest> findByIdAndParentId(Long parentQuestId, Long parentId);
}