package site.yongdonfarm.quest.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.quest.entity.ChildQuest;
import site.yongdonfarm.quest.entity.QuestStatus;
import site.yongdonfarm.quest.repository.ChildQuestRepository;
import site.yongdonfarm.user.repository.ChildRepository;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ParentQuestIssueCancelService {

    private final ChildQuestRepository childQuestRepository;
    private final ChildRepository childRepository;

    @Transactional
    public void cancel(Long parentId, Long childQuestId) {
        ChildQuest childQuest = childQuestRepository.findById(childQuestId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_QUEST_NOT_FOUND));

        validateParentAccess(parentId, childQuest);
        validateCancelable(childQuest);

        childQuestRepository.delete(childQuest);
    }

    private void validateParentAccess(Long parentId, ChildQuest childQuest) {
        Long childId = childQuest.getChild().getId();

        boolean accessible = childRepository.existsByIdAndParent_Id(childId, parentId);
        if (!accessible) {
            throw new GlobalException(ErrorCode.ACCESS_DENIED);
        }
    }

    private void validateCancelable(ChildQuest childQuest) {
        if (childQuest.getStatus() != QuestStatus.WAIT) {
            throw new GlobalException(ErrorCode.INVALID_QUEST_STATUS_CHANGE);
        }
    }
}