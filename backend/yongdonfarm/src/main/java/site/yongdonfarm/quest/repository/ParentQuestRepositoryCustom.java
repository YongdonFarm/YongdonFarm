package site.yongdonfarm.quest.repository;

import site.yongdonfarm.quest.dto.response.QuestItemResponse;

import java.util.List;

public interface ParentQuestRepositoryCustom {
    List<QuestItemResponse> findQuestItems(Long parentId, String category);
}
