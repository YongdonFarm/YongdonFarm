package site.yongdonfarm.quest.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.ai.repository.AiChatCacheRepository;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.demand_deposit.constant.MoneyTransferType;
import site.yongdonfarm.demand_deposit.dto.DemandDepositInfo;
import site.yongdonfarm.demand_deposit.reader.DemandDepositAccountOwnershipReader;
import site.yongdonfarm.demand_deposit.reader.DemandDepositReader;
import site.yongdonfarm.external.ssafy.client.SsafyDemandDepositClient;
import site.yongdonfarm.external.ssafy.dto.request.demand_deposit.UpdateDemandDepositAccountTransferRequest;
import site.yongdonfarm.external.ssafy.factory.SsafyDemandDepositRequestFactory;
import site.yongdonfarm.quest.dto.request.ParentQuestReviewRequest;
import site.yongdonfarm.quest.entity.ChildQuest;
import site.yongdonfarm.quest.entity.QuestStatus;
import site.yongdonfarm.quest.repository.ChildQuestRepository;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;
import site.yongdonfarm.user.entity.User;

import java.math.BigDecimal;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ParentQuestReviewService {

    private final ChildQuestRepository childQuestRepository;

    private final DemandDepositReader demandDepositReader;
    private final DemandDepositAccountOwnershipReader demandDepositAccountOwnershipReader;
    private final SsafyDemandDepositRequestFactory ssafyDemandDepositRequestFactory;
    private final SsafyDemandDepositClient ssafyDemandDepositClient;
    private final AiChatCacheRepository aiChatCacheRepository;

    @Transactional
    public void review(
            AuthenticatedUser authenticatedUser,
            Long childQuestId,
            ParentQuestReviewRequest request
    ) {
        ChildQuest childQuest = childQuestRepository.findById(childQuestId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_QUEST_NOT_FOUND));

        validateParentAccess(authenticatedUser.userId(), childQuest);
        validateReviewableStatus(childQuest);

        transferReward(childQuest);
        aiChatCacheRepository.deleteTodayCacheAndLock(childQuest.getChild().getId());

        childQuest.completeReview(request.review());

        BigDecimal averageReviewScore =
                childQuestRepository.findAverageReviewScoreByChildId(childQuest.getChild().getId());

        childQuest.getChild().updateReviewScore(averageReviewScore);
    }

    private void validateParentAccess(Long parentId, ChildQuest childQuest) {
        User parent = childQuest.getChild().getParent();

        if (parent == null || !parent.getId().equals(parentId)) {
            throw new GlobalException(ErrorCode.ACCESS_DENIED);
        }
    }

    private void validateReviewableStatus(ChildQuest childQuest) {
        if (childQuest.getStatus() != QuestStatus.REQUEST) {
            throw new GlobalException(ErrorCode.INVALID_QUEST_STATUS_CHANGE);
        }
    }

    private void transferReward(ChildQuest childQuest) {
        User parent = childQuest.getChild().getParent();
        User childUser = childQuest.getChild().getChildUser();

        DemandDepositInfo parentAccount = demandDepositReader.read(parent.getUserKey());
        DemandDepositInfo childAccount = demandDepositReader.read(childUser.getUserKey());

        validateOwnedWithdrawalAccount(parent.getUserKey(), parentAccount.accountNumber());
        validateDifferentAccount(parentAccount.accountNumber(), childAccount.accountNumber());

        UpdateDemandDepositAccountTransferRequest ssafyRequest =
                ssafyDemandDepositRequestFactory.transfer(
                        parent.getUserKey(),
                        childAccount.accountNumber(),
                        MoneyTransferType.QUEST_REWARD.getMemo(),
                        String.valueOf(childQuest.getReward()),
                        parentAccount.accountNumber(),
                        MoneyTransferType.QUEST_REWARD.getMemo()
                );

        ssafyDemandDepositClient.transfer(ssafyRequest);
    }

    private void validateOwnedWithdrawalAccount(String userKey, String withdrawalAccountNumber) {
        boolean exists = demandDepositAccountOwnershipReader.exists(userKey, withdrawalAccountNumber);

        if (!exists) {
            throw new GlobalException(ErrorCode.FORBIDDEN_ACCOUNT_ACCESS);
        }
    }

    private void validateDifferentAccount(String withdrawalAccountNumber, String depositAccountNumber) {
        if (withdrawalAccountNumber.equals(depositAccountNumber)) {
            throw new GlobalException(ErrorCode.INVALID_TRANSFER_ACCOUNT);
        }
    }
}
