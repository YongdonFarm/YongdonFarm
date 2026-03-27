package site.yongdonfarm.quest.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.quest.entity.ParentQuest;
import site.yongdonfarm.quest.repository.ParentQuestRepository;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ParentQuestDeleteService {

    private final ParentQuestRepository parentQuestRepository;

    @Transactional
    public void delete(Long parentId, Long parentQuestId) {
        ParentQuest parentQuest = parentQuestRepository.findByIdAndParentId(parentQuestId, parentId)
                .orElseThrow(() -> new GlobalException(ErrorCode.PARENT_QUEST_NOT_FOUND));

        parentQuestRepository.delete(parentQuest);
    }
}
