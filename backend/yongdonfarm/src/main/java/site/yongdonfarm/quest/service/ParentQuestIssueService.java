package site.yongdonfarm.quest.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.quest.entity.ChildQuest;
import site.yongdonfarm.quest.entity.ParentQuest;
import site.yongdonfarm.quest.repository.ChildQuestRepository;
import site.yongdonfarm.quest.repository.ParentQuestRepository;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.reader.ChildReader;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ParentQuestIssueService {

    private final ParentQuestRepository parentQuestRepository;
    private final ChildReader childReader;
    private final ChildQuestRepository childQuestRepository;

    @Transactional
    public void issue(Long parentId, Long parentQuestId) {
        ParentQuest parentQuest = parentQuestRepository.findByIdAndParentId(parentQuestId, parentId)
                .orElseThrow(() -> new GlobalException(ErrorCode.PARENT_QUEST_NOT_FOUND));

        Child child = childReader.read(parentQuest.getChildId());

        ChildQuest childQuest = ChildQuest.create(child, parentQuest);

        childQuestRepository.save(childQuest);
    }
}