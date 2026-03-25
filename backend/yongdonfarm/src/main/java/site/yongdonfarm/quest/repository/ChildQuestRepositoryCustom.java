package site.yongdonfarm.quest.repository;

import site.yongdonfarm.quest.dto.response.ChildQuestItemResponse;
import site.yongdonfarm.quest.dto.response.PublishedQuestItemResponse;
import site.yongdonfarm.quest.dto.response.RequestQuestItemResponse;
import site.yongdonfarm.quest.entity.ChildQuest;
import site.yongdonfarm.quest.entity.QuestStatus;

import java.util.List;

public interface ChildQuestRepositoryCustom {
    List<ChildQuest> findQuestItemsByChildIdAndStatus(Long childId, QuestStatus status);
    List<PublishedQuestItemResponse> findPublishedQuestItems(Long childId, String category, QuestStatus status);
    List<RequestQuestItemResponse> findRequestQuestItems(Long childId, String category, QuestStatus status);
}
