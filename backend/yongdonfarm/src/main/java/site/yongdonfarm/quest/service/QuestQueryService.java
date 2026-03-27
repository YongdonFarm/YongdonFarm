package site.yongdonfarm.quest.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.quest.dto.response.QuestTemplateItem;
import site.yongdonfarm.quest.dto.response.QuestTemplateResponse;
import site.yongdonfarm.quest.entity.Quest;
import site.yongdonfarm.quest.entity.QuestCategory;
import site.yongdonfarm.quest.repository.QuestRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class QuestQueryService {

    private final QuestRepository questRepository;

    public QuestTemplateResponse getQuestTemplates(String category) {

        List<Quest> quests;

        if (category == null) {
            quests = questRepository.findAll();
        } else {
            QuestCategory questCategory = QuestCategory.from(category);
            quests = questRepository.findAllByCategory(questCategory);
        }

        List<QuestTemplateItem> result = quests.stream()
                .map(q -> new QuestTemplateItem(
                        q.getId(),
                        q.getName(),
                        q.getCategory(),
                        q.getReward()
                ))
                .toList();

        return new QuestTemplateResponse(result);
    }
}
