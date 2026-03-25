package site.yongdonfarm.quest.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.quest.dto.request.ParentQuestCreateRequest;
import site.yongdonfarm.quest.dto.request.ParentQuestUpdateRequest;
import site.yongdonfarm.quest.dto.response.ParentQuestDetailResponse;
import site.yongdonfarm.quest.entity.ParentQuest;
import site.yongdonfarm.quest.repository.ParentQuestRepository;
import site.yongdonfarm.user.repository.ChildRepository;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ParentQuestService {
    private final ChildRepository childRepository;
    private final ParentQuestRepository parentQuestRepository;

    @Transactional
    public void updateParentQuest(Long parentId, Long childId, Long questId,
                                  ParentQuestUpdateRequest request) {

        validateParentOwnsChild(parentId, childId);

        ParentQuest parentQuest = parentQuestRepository.findByIdAndParentId(questId, parentId)
                .orElseThrow(() -> new GlobalException(ErrorCode.PARENT_QUEST_NOT_FOUND));

        parentQuest.update(
                request.title(),
                request.content(),
                request.category(),
                request.reward()
        );
    }

    public void createParentQuest(Long parentId, Long childId, ParentQuestCreateRequest request) {
        validateParentOwnsChild(parentId, childId);

        ParentQuest parentQuest = ParentQuest.createParentQuest(
                parentId,
                request.title(),
                request.content(),
                request.category(),
                request.reward()
        );

        parentQuestRepository.save(parentQuest);
    }

    public ParentQuestDetailResponse getParentQuest(Long parentId, Long childId, Long questId) {
        validateParentOwnsChild(parentId, childId);

        ParentQuest parentQuest = parentQuestRepository.findByIdAndParentId(questId, parentId)
                .orElseThrow(() -> new GlobalException(ErrorCode.PARENT_QUEST_NOT_FOUND));

        return ParentQuestDetailResponse.from(parentQuest);
    }

    private void validateParentOwnsChild(Long parentId, Long childId) {
        boolean exists = childRepository.existsByIdAndParent_Id(childId, parentId);
        if (!exists) {
            throw new GlobalException(ErrorCode.CHILD_NOT_FOUND);
        }
    }
}
