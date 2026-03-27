package site.yongdonfarm.quest.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.quest.dto.request.ParentQuestCustomCreateRequest;
import site.yongdonfarm.quest.entity.ParentQuest;
import site.yongdonfarm.quest.entity.QuestCategory;
import site.yongdonfarm.quest.repository.ParentQuestRepository;
import site.yongdonfarm.user.repository.ChildRepository;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ParentQuestCustomCommandService {

    private final ChildRepository childRepository;
    private final ParentQuestRepository parentQuestRepository;

    @Transactional
    public void create(
            Long parentId,
            Long childId,
            ParentQuestCustomCreateRequest request
    ) {
        validateParentChild(parentId, childId);

        QuestCategory category = QuestCategory.from(request.category());

        ParentQuest parentQuest = ParentQuest.createCustom(
                parentId,
                childId,
                request.title(),
                request.content(),
                category,
                request.reward()
        );

        parentQuestRepository.save(parentQuest);
    }

    private void validateParentChild(Long parentId, Long childId) {
        if (!childRepository.existsByIdAndParent_Id(childId, parentId)) {
            throw new GlobalException(ErrorCode.FORBIDDEN_CHILD_ACCESS);
        }
    }
}
