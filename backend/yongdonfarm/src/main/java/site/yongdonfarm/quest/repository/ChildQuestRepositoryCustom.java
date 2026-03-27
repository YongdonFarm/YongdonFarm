package site.yongdonfarm.quest.repository;

import site.yongdonfarm.quest.entity.ChildQuest;
import site.yongdonfarm.quest.entity.QuestStatus;

import java.util.List;

public interface ChildQuestRepositoryCustom {
    List<ChildQuest> findByChildIdAndStatus(Long childId, QuestStatus status);
}
