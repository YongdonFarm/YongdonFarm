package site.yongdonfarm.parent.service;


import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.deposit.dto.response.DepositAccountAssetInfo;
import site.yongdonfarm.deposit.entity.ChildDeposit;
import site.yongdonfarm.deposit.entity.Deposit;
import site.yongdonfarm.deposit.entity.DepositStatus;
import site.yongdonfarm.deposit.reader.DepositAccountAssetReader;
import site.yongdonfarm.deposit.repository.ChildDepositRepository;
import site.yongdonfarm.deposit.repository.DepositRepository;
import site.yongdonfarm.parent.dto.request.GranaryRewardDeleteRequest;
import site.yongdonfarm.parent.dto.request.GranaryRewardUpdateRequest;
import site.yongdonfarm.parent.dto.response.ChildDepositGranaryItemResponse;
import site.yongdonfarm.parent.dto.response.ChildGranaryResponse;
import site.yongdonfarm.parent.dto.response.ChildSavingGranaryItemResponse;
import site.yongdonfarm.saving.dto.response.SavingAccountAssetInfo;
import site.yongdonfarm.saving.entity.ChildSaving;
import site.yongdonfarm.saving.entity.Saving;
import site.yongdonfarm.saving.entity.SavingStatus;
import site.yongdonfarm.saving.reader.SavingAccountAssetReader;
import site.yongdonfarm.saving.repository.ChildSavingRepository;
import site.yongdonfarm.saving.repository.SavingRepository;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.repository.ChildRepository;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;


@Service
@RequiredArgsConstructor
@Transactional
public class GranaryService {

    private final ChildRepository childRepository;
    private final ChildDepositRepository childDepositRepository;
    private final ChildSavingRepository childSavingRepository;
    private final DepositRepository depositRepository;
    private final SavingRepository savingRepository;
    private final DepositAccountAssetReader depositAccountAssetReader;
    private final SavingAccountAssetReader savingAccountAssetReader;

    @Transactional(readOnly = true)
    public ChildGranaryResponse getChildGranary(Long parentUserId, Long childId) {
        Child child = validateParentOwnsChild(parentUserId, childId);

        List<ChildDeposit> childDeposits =
                childDepositRepository.findAllByChildIdAndStatus(childId, DepositStatus.ACTIVE);

        List<ChildSaving> childSavings =
                childSavingRepository.findAllByChildIdAndStatus(childId, SavingStatus.ACTIVE);

        List<ChildDepositGranaryItemResponse> depositResponses =
                buildDepositResponses(child.getChildUser().getUserKey(), childDeposits);

        List<ChildSavingGranaryItemResponse> savingResponses =
                buildSavingResponses(child.getChildUser().getUserKey(), childSavings);

        return new ChildGranaryResponse(depositResponses, savingResponses);
    }

    public void updateGranaryReward(Long parentUserId, Long childId, GranaryRewardUpdateRequest request) {
        validateParentOwnsChild(parentUserId, childId);

        if (request.granaryType().isDeposit()) {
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

    private List<ChildDepositGranaryItemResponse> buildDepositResponses(
            String childUserKey,
            List<ChildDeposit> childDeposits
    ) {
        if (childDeposits.isEmpty()) {
            return List.of();
        }

        Map<Long, Deposit> depositMap = getDepositMap(childDeposits);
        Map<String, List<DepositAccountAssetInfo>> accountMap = getDepositAccountMapByName(childUserKey);

        List<ChildDepositGranaryItemResponse> responses = new ArrayList<>();

        for (ChildDeposit childDeposit : childDeposits) {
            Deposit deposit = depositMap.get(childDeposit.getDepositId());

            if (deposit == null) {
                continue;
            }

            List<DepositAccountAssetInfo> matchedAccounts =
                    accountMap.getOrDefault(deposit.getName(), List.of());

            for (DepositAccountAssetInfo matchedAccount : matchedAccounts) {
                responses.add(new ChildDepositGranaryItemResponse(
                        childDeposit.getId(),
                        matchedAccount.accountName(),
                        matchedAccount.balance(),
                        matchedAccount.interestRate(),
                        childDeposit.getStartDate(),
                        childDeposit.getEndDate(),
                        childDeposit.getRewardItem()
                ));
            }
        }

        return responses;
    }

    private List<ChildSavingGranaryItemResponse> buildSavingResponses(
            String childUserKey,
            List<ChildSaving> childSavings
    ) {
        if (childSavings.isEmpty()) {
            return List.of();
        }

        Map<Long, Saving> savingMap = getSavingMap(childSavings);
        Map<String, List<SavingAccountAssetInfo>> accountMap = getSavingAccountMapByName(childUserKey);

        List<ChildSavingGranaryItemResponse> responses = new ArrayList<>();

        for (ChildSaving childSaving : childSavings) {
            Saving saving = savingMap.get(childSaving.getSavingId());

            if (saving == null) {
                continue;
            }

            List<SavingAccountAssetInfo> matchedAccounts =
                    accountMap.getOrDefault(saving.getName(), List.of());

            for (SavingAccountAssetInfo matchedAccount : matchedAccounts) {
                responses.add(new ChildSavingGranaryItemResponse(
                        childSaving.getId(),
                        matchedAccount.accountName(),
                        matchedAccount.balance(),
                        matchedAccount.interestRate(),
                        childSaving.getStartDate(),
                        childSaving.getEndDate(),
                        childSaving.getRewardItem()
                ));
            }
        }

        return responses;
    }

    private Map<Long, Deposit> getDepositMap(List<ChildDeposit> childDeposits) {
        List<Long> depositIds = childDeposits.stream()
                .map(ChildDeposit::getDepositId)
                .distinct()
                .toList();

        Map<Long, Deposit> result = new HashMap<>();
        for (Deposit deposit : depositRepository.findAllById(depositIds)) {
            result.put(deposit.getId(), deposit);
        }
        return result;
    }

    private Map<Long, Saving> getSavingMap(List<ChildSaving> childSavings) {
        List<Long> savingIds = childSavings.stream()
                .map(ChildSaving::getSavingId)
                .distinct()
                .toList();

        Map<Long, Saving> result = new HashMap<>();
        for (Saving saving : savingRepository.findAllById(savingIds)) {
            result.put(saving.getId(), saving);
        }
        return result;
    }

    private Map<String, List<DepositAccountAssetInfo>> getDepositAccountMapByName(String userKey) {
        List<DepositAccountAssetInfo> accounts = depositAccountAssetReader.inquire(userKey);

        Map<String, List<DepositAccountAssetInfo>> result = new HashMap<>();
        for (DepositAccountAssetInfo account : accounts) {
            result.computeIfAbsent(account.accountName(), key -> new ArrayList<>())
                    .add(account);
        }
        return result;
    }

    private Map<String, List<SavingAccountAssetInfo>> getSavingAccountMapByName(String userKey) {
        List<SavingAccountAssetInfo> accounts = savingAccountAssetReader.inquire(userKey);

        Map<String, List<SavingAccountAssetInfo>> result = new HashMap<>();
        for (SavingAccountAssetInfo account : accounts) {
            result.computeIfAbsent(account.accountName(), key -> new ArrayList<>())
                    .add(account);
        }
        return result;
    }

    private Child validateParentOwnsChild(Long parentUserId, Long childId) {
        Child child = childRepository.findById(childId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_NOT_FOUND));

        if (child.getParent() == null || !child.getParent().getId().equals(parentUserId)) {
            throw new GlobalException(ErrorCode.ACCESS_DENIED);
        }

        return child;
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
