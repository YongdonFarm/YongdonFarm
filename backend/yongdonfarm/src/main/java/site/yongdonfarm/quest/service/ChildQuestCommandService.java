package site.yongdonfarm.quest.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.quest.dto.request.ChildQuestStatusUpdateRequest;
import site.yongdonfarm.quest.dto.request.ChildQuestUpdateStatus;
import site.yongdonfarm.quest.dto.response.ChildQuestStatusUpdateResponse;
import site.yongdonfarm.quest.entity.ChildQuest;
import site.yongdonfarm.quest.repository.ChildQuestRepository;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.reader.ChildReader;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ChildQuestCommandService {

    private final ChildReader childReader;
    private final ChildQuestRepository childQuestRepository;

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
}
