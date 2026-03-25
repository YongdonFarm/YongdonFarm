package site.yongdonfarm.quest.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import site.yongdonfarm.quest.entity.ChildQuest;
import site.yongdonfarm.quest.entity.QuestStatus;

import java.util.Optional;

public interface ChildQuestRepository extends JpaRepository<ChildQuest, Long>, ChildQuestRepositoryCustom {
    boolean existsByChild_IdAndQuestIdAndStatus(Long childId, Long questId, QuestStatus status);
    Optional<ChildQuest> findByChild_IdAndQuestIdAndStatus(Long childId, Long questId, QuestStatus status);
    Optional<ChildQuest> findByChild_IdAndQuestId(Long childId, Long questId);
}
