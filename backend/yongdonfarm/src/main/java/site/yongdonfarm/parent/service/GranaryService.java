package site.yongdonfarm.parent.service;


import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.deposit.entity.ChildDeposit;
import site.yongdonfarm.deposit.repository.ChildDepositRepository;
import site.yongdonfarm.parent.dto.request.GranaryRewardDeleteRequest;
import site.yongdonfarm.parent.dto.request.GranaryRewardUpdateRequest;
import site.yongdonfarm.saving.entity.ChildSaving;
import site.yongdonfarm.saving.repository.ChildSavingRepository;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.repository.ChildRepository;


@Service
@RequiredArgsConstructor
@Transactional
public class GranaryService {
    private final ChildRepository childRepository;
    private final ChildDepositRepository childDepositRepository;
    private final ChildSavingRepository childSavingRepository;

    public void updateGranaryReward(Long parentUserId, Long childId, GranaryRewardUpdateRequest request){
        validateParentOwnsChild(parentUserId, childId);
        if(request.granaryType().isDeposit()){
            updateDepositReward(childId, request.granaryId(), request.reward());
            return;
        }
        if (request.granaryType().isSaving()) {
            updateSavingReward(childId, request.granaryId(), request.reward());
            return;
        }
        throw new GlobalException(ErrorCode.INVALID_GRANARY_TYPE);
    }

    public void deleteGranaryReward(Long parentUserId, Long childId, GranaryRewardDeleteRequest request) {
        validateParentOwnsChild(parentUserId, childId);

        if (request.granaryType().isDeposit()) {
            deleteDepositReward(childId, request.granaryId());
            return;
        }

        if (request.granaryType().isSaving()) {
            deleteSavingReward(childId, request.granaryId());
            return;
        }

        throw new GlobalException(ErrorCode.INVALID_GRANARY_TYPE);
    }

    private void validateParentOwnsChild(Long parentUserId, Long childId) {
        Child child = childRepository.findById(childId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_NOT_FOUND));

        if (child.getParent() == null || !child.getParent().getId().equals(parentUserId)) {
            throw new GlobalException(ErrorCode.ACCESS_DENIED);
        }
    }

    private void updateDepositReward(Long childId, Long granaryId, String reward) {
        ChildDeposit childDeposit = childDepositRepository.findById(granaryId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_DEPOSIT_NOT_FOUND));

        validateDepositOwnership(childId, childDeposit);
        childDeposit.updateRewardItem(reward);
    }

    private void updateSavingReward(Long childId, Long granaryId, String reward) {
        ChildSaving childSaving = childSavingRepository.findById(granaryId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_SAVING_NOT_FOUND));

        validateSavingOwnership(childId, childSaving);
        childSaving.updateRewardItem(reward);
    }

    private void deleteDepositReward(Long childId, Long granaryId) {
        ChildDeposit childDeposit = childDepositRepository.findById(granaryId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_DEPOSIT_NOT_FOUND));

        validateDepositOwnership(childId, childDeposit);
        childDeposit.deleteRewardItem();
    }

    private void deleteSavingReward(Long childId, Long granaryId) {
        ChildSaving childSaving = childSavingRepository.findById(granaryId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_SAVING_NOT_FOUND));

        validateSavingOwnership(childId, childSaving);
        childSaving.deleteRewardItem();
    }

    private void validateDepositOwnership(Long childId, ChildDeposit childDeposit) {
        if (!childDeposit.getChild().getId().equals(childId)) {
            throw new GlobalException(ErrorCode.ACCESS_DENIED);
        }
    }

    private void validateSavingOwnership(Long childId, ChildSaving childSaving) {
        if (!childSaving.getChild().getId().equals(childId)) {
            throw new GlobalException(ErrorCode.ACCESS_DENIED);
        }
    }


}
