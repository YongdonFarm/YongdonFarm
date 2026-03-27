package site.yongdonfarm.quest.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import site.yongdonfarm.quest.entity.ChildQuest;

import java.util.Optional;

public interface ChildQuestRepository extends JpaRepository<ChildQuest, Long>, ChildQuestRepositoryCustom {
    Optional<ChildQuest> findByIdAndChildId(Long childQuestId, Long childId);
}
