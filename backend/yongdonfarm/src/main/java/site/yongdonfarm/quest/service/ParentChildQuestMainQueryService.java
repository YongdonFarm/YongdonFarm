package site.yongdonfarm.quest.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.quest.dto.response.ChildQuestMainResponse;
import site.yongdonfarm.quest.dto.response.ChildQuestItemResponse;
import site.yongdonfarm.quest.dto.response.ParentQuestTemplateResponse;
import site.yongdonfarm.quest.entity.ChildQuest;
import site.yongdonfarm.quest.entity.ParentQuest;
import site.yongdonfarm.quest.entity.QuestCategory;
import site.yongdonfarm.quest.entity.QuestStatus;
import site.yongdonfarm.quest.repository.ChildQuestRepository;
import site.yongdonfarm.quest.repository.ParentQuestRepository;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.repository.ChildRepository;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ParentChildQuestMainQueryService {

    private final ChildRepository childRepository;
    private final ChildQuestRepository childQuestRepository;
    private final ParentQuestRepository parentQuestRepository;

    public ChildQuestMainResponse getChildQuestMain(Long parentId, Long childId, String category) {
        Child child = childRepository.findById(childId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_NOT_FOUND));

        validateParentChild(parentId, childId);

        List<ChildQuestItemResponse> childRequestQuest =
                toChildQuestResponses(childQuestRepository.findByChildIdAndStatus(childId, QuestStatus.REQUEST));

        List<ChildQuestItemResponse> childActiveQuest =
                toChildQuestResponses(childQuestRepository.findByChildIdAndStatus(childId, QuestStatus.ACTIVE));

        List<ChildQuestItemResponse> childUnActiveQuest =
                toChildQuestResponses(childQuestRepository.findByChildIdAndStatus(childId, QuestStatus.UNACTIVE));

        List<ParentQuestTemplateResponse> parentMakeQuestTemplate =
                getParentTemplates(childId, category);

        return new ChildQuestMainResponse(
                child.getReviewScore(),
                childRequestQuest,
                parentMakeQuestTemplate,
                childActiveQuest,
                childUnActiveQuest
        );
    }

    private void validateParentChild(Long parentId, Long childId) {
        if (!childRepository.existsByIdAndParent_Id(childId, parentId)) {
            throw new GlobalException(ErrorCode.FORBIDDEN_CHILD_ACCESS);
        }
    }

    private List<ChildQuestItemResponse> toChildQuestResponses(List<ChildQuest> childQuests) {
        return childQuests.stream()
                .map(childQuest -> new ChildQuestItemResponse(
                        childQuest.getId(),
                        childQuest.getTitle(),
                        childQuest.getContent(),
                        childQuest.getReward()
                ))
                .toList();
    }

    private List<ParentQuestTemplateResponse> toParentQuestTemplateResponses(List<ParentQuest> parentQuests) {
        return parentQuests.stream()
                .map(parentQuest -> new ParentQuestTemplateResponse(
                        parentQuest.getId(),
                        parentQuest.getName(),
                        parentQuest.getContent(),
                        parentQuest.getReward()
                ))
                .toList();
    }

    private List<ParentQuestTemplateResponse> getParentTemplates(
            Long childId,
            String category
    ) {
        List<ParentQuest> parentQuests;

        if (category == null || category.isBlank()) {
            parentQuests = parentQuestRepository.findAllByChildIdOrderByIdDesc(childId);
        } else {
            QuestCategory questCategory = QuestCategory.from(category);
            parentQuests = parentQuestRepository
                    .findAllByChildIdAndCategoryOrderByIdDesc(childId, questCategory);
        }

        return parentQuests.stream()
                .map(parentQuest -> new ParentQuestTemplateResponse(
                        parentQuest.getId(),
                        parentQuest.getName(),
                        parentQuest.getContent(),
                        parentQuest.getReward()
                ))
                .toList();
    }
}