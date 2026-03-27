package site.yongdonfarm.quest.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.quest.dto.request.ParentQuestTemplateCreateRequest;
import site.yongdonfarm.quest.dto.response.ParentQuestTemplateCreateResponse;
import site.yongdonfarm.quest.entity.ParentQuest;
import site.yongdonfarm.quest.entity.Quest;
import site.yongdonfarm.quest.repository.ParentQuestRepository;
import site.yongdonfarm.quest.repository.QuestRepository;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.repository.ChildRepository;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ParentQuestTemplateCommandService {

    private final ChildRepository childRepository;
    private final QuestRepository questRepository;
    private final ParentQuestRepository parentQuestRepository;

    @Transactional
    public ParentQuestTemplateCreateResponse create(
            Long parentId,
            Long childId,
            Long questId,
            ParentQuestTemplateCreateRequest request
    ) {
        Child child = childRepository.findByIdAndParent_Id(childId, parentId)
                .orElseThrow(() -> new GlobalException(ErrorCode.FORBIDDEN_CHILD_ACCESS));

        Quest quest = questRepository.findById(questId)
                .orElseThrow(() -> new GlobalException(ErrorCode.PARENT_QUEST_NOT_FOUND));

        ParentQuest parentQuest = ParentQuest.fromTemplate(
                parentId,
                child.getId(),
                quest,
                request.content(),
                request.reward()
        );

        ParentQuest savedParentQuest = parentQuestRepository.save(parentQuest);

        return new ParentQuestTemplateCreateResponse(
                savedParentQuest.getId(),
                child.getId(),
                quest.getId(),
                savedParentQuest.getName(),
                savedParentQuest.getContent(),
                savedParentQuest.getCategory(),
                savedParentQuest.getReward()
        );
    }
}
