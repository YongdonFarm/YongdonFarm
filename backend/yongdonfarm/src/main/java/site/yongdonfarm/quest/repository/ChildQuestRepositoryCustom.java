package site.yongdonfarm.quest.repository;

import site.yongdonfarm.quest.entity.ChildQuest;
import site.yongdonfarm.quest.entity.QuestStatus;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

public interface ChildQuestRepositoryCustom {
    List<ChildQuest> findByChildIdAndStatus(Long childId, QuestStatus status);

    Optional<ChildQuest> findRequestQuestDetailById(Long childQuestId);

    BigDecimal findAverageReviewScoreByChildId(Long childId);
}
