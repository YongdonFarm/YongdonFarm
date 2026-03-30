package site.yongdonfarm.quest.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.quest.dto.request.ChildQuestReviewRequest;
import site.yongdonfarm.quest.dto.request.ChildQuestStatusUpdateRequest;
import site.yongdonfarm.quest.dto.request.ChildQuestUpdateStatus;
import site.yongdonfarm.quest.dto.response.ChildQuestStatusUpdateResponse;
import site.yongdonfarm.quest.entity.ChildQuest;
import site.yongdonfarm.quest.entity.ChildQuestImage;
import site.yongdonfarm.quest.entity.QuestStatus;
import site.yongdonfarm.quest.repository.ChildQuestImageRepository;
import site.yongdonfarm.quest.repository.ChildQuestRepository;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.reader.ChildReader;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ChildQuestCommandService {

    private final ChildReader childReader;
    private final ChildQuestRepository childQuestRepository;
    private final ChildQuestImageRepository childQuestImageRepository;

    @Transactional
    public ChildQuestStatusUpdateResponse updateStatus(
            Long childId,
            Long childQuestId,
            ChildQuestStatusUpdateRequest request
    ) {
        Child child = childReader.read(childId);

        ChildQuest childQuest = childQuestRepository.findByIdAndChildId(childQuestId, child.getId())
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_QUEST_NOT_FOUND));

        ChildQuestUpdateStatus updateStatus = ChildQuestUpdateStatus.from(request.status());

        changeStatus(childQuest, updateStatus);

        return new ChildQuestStatusUpdateResponse(
                childQuest.getId(),
                updateStatus.name()
        );
    }

    private void changeStatus(ChildQuest childQuest, ChildQuestUpdateStatus updateStatus) {
        if (updateStatus == ChildQuestUpdateStatus.WAIT) {
            childQuest.deactivate();
            return;
        }

        if (updateStatus == ChildQuestUpdateStatus.ACTIVE) {
            childQuest.activate();
            return;
        }

        throw new GlobalException(ErrorCode.INVALID_QUEST_STATUS);
    }

    @Transactional
    public void requestReview(
            Long childId,
            Long childQuestId,
            ChildQuestReviewRequest request
    ) {
        Child child = childReader.read(childId);

        ChildQuest childQuest = childQuestRepository.findByIdAndChildId(childQuestId, child.getId())
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_QUEST_NOT_FOUND));

        validateReviewRequestable(childQuest);

        List<ChildQuestImage> images = request.imageUrls().stream()
                .map(imageUrl -> ChildQuestImage.create(childQuest, imageUrl))
                .toList();

        childQuestImageRepository.saveAll(images);
        childQuest.requestReview();
    }

    private void validateReviewRequestable(ChildQuest childQuest) {
        if (childQuest.getStatus() != QuestStatus.ACTIVE) {
            throw new GlobalException(ErrorCode.INVALID_QUEST_STATUS_CHANGE);
        }
    }
}
