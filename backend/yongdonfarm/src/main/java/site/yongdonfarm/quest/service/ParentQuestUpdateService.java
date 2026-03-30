package site.yongdonfarm.quest.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.quest.dto.request.ParentQuestUpdateRequest;
import site.yongdonfarm.quest.entity.ParentQuest;
import site.yongdonfarm.quest.entity.QuestCategory;
import site.yongdonfarm.quest.repository.ParentQuestRepository;

@Service
@RequiredArgsConstructor
@Transactional
public class ParentQuestUpdateService {

    private final ParentQuestRepository parentQuestRepository;

    public void update(Long parentId, Long parentQuestId, ParentQuestUpdateRequest request) {
        ParentQuest parentQuest = parentQuestRepository.findByIdAndParentId(parentQuestId, parentId)
                .orElseThrow(() -> new GlobalException(ErrorCode.PARENT_QUEST_NOT_FOUND));

        QuestCategory category = QuestCategory.from(request.category());

        parentQuest.update(
                request.title(),
                request.content(),
                category,
                request.reward()
        );
    }
}
