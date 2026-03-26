package site.yongdonfarm.user.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.deposit.dto.response.DepositAccountAssetInfo;
import site.yongdonfarm.deposit.entity.ChildDeposit;
import site.yongdonfarm.deposit.entity.Deposit;
import site.yongdonfarm.deposit.entity.DepositStatus;
import site.yongdonfarm.deposit.reader.DepositAccountAssetReader;
import site.yongdonfarm.deposit.repository.ChildDepositRepository;
import site.yongdonfarm.deposit.repository.DepositRepository;
import site.yongdonfarm.loan.entity.ChildLoan;
import site.yongdonfarm.loan.repository.ChildLoanRepository;
import site.yongdonfarm.saving.dto.response.SavingAccountAssetInfo;
import site.yongdonfarm.saving.entity.ChildSaving;
import site.yongdonfarm.saving.entity.Saving;
import site.yongdonfarm.saving.entity.SavingStatus;
import site.yongdonfarm.saving.reader.SavingAccountAssetReader;
import site.yongdonfarm.saving.repository.ChildSavingRepository;
import site.yongdonfarm.saving.repository.SavingRepository;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;
import site.yongdonfarm.user.dto.response.*;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.reader.ChildReader;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class UserAssetQueryService {

    private final ChildReader childReader;
    private final ChildDepositRepository childDepositRepository;
    private final ChildSavingRepository childSavingRepository;
    private final ChildLoanRepository childLoanRepository;
    private final DepositRepository depositRepository;
    private final SavingRepository savingRepository;
    private final DepositAccountAssetReader depositAccountAssetReader;
    private final SavingAccountAssetReader savingAccountAssetReader;

    public UserAssetsResponse getMyAssets(AuthenticatedUser user) {
        Child child = childReader.read(user.userId());

        List<ChildDeposit> childDeposits =
                childDepositRepository.findAllByChildIdAndStatus(child.getId(), DepositStatus.ACTIVE);

        List<ChildSaving> childSavings =
                childSavingRepository.findAllByChildIdAndStatus(child.getId(), SavingStatus.ACTIVE);

        List<ChildLoan> activeLoans =
                childLoanRepository.findAssetActiveLoansByChildId(child.getId());

        List<ChildLoan> pendingLoans =
                childLoanRepository.findAssetPendingLoansByChildId(child.getId());

        List<DepositAssetItemResponse> depositResponses =
                buildDepositResponses(user.userKey(), childDeposits);

        List<SavingAssetItemResponse> savingResponses =
                buildSavingResponses(user.userKey(), childSavings);

        LoanAssetResponse loanResponse = new LoanAssetResponse(
                activeLoans.stream()
                        .map(this::toActiveLoanResponse)
                        .toList(),
                pendingLoans.stream()
                        .map(this::toPendingLoanResponse)
                        .toList()
        );

        return new UserAssetsResponse(
                depositResponses,
                savingResponses,
                loanResponse
        );
    }

    private List<DepositAssetItemResponse> buildDepositResponses(
            String userKey,
            List<ChildDeposit> childDeposits
    ) {
        if (childDeposits.isEmpty()) {
            return List.of();
        }

        Map<Long, Deposit> depositMap = getDepositMap(childDeposits);
        Map<String, List<DepositAccountAssetInfo>> accountMap = getDepositAccountMapByName(userKey);

        List<DepositAssetItemResponse> responses = new ArrayList<>();

        for (ChildDeposit childDeposit : childDeposits) {
            Deposit deposit = depositMap.get(childDeposit.getDepositId());

            if (deposit == null) {
                continue;
            }

            List<DepositAccountAssetInfo> matchedAccounts =
                    accountMap.getOrDefault(deposit.getName(), List.of());

            for (DepositAccountAssetInfo matchedAccount : matchedAccounts) {
                responses.add(new DepositAssetItemResponse(
                        deposit.getId(),
                        matchedAccount.accountNumber(),
                        deposit.getName(),
                        matchedAccount.balance(),
                        matchedAccount.interestRate(),
                        childDeposit.getRewardItem()
                ));
            }
        }

        return responses;
    }

    private List<SavingAssetItemResponse> buildSavingResponses(
            String userKey,
            List<ChildSaving> childSavings
    ) {
        if (childSavings.isEmpty()) {
            return List.of();
        }

        Map<Long, Saving> savingMap = getSavingMap(childSavings);
        Map<String, List<SavingAccountAssetInfo>> accountMap = getSavingAccountMapByName(userKey);

        List<SavingAssetItemResponse> responses = new ArrayList<>();

        for (ChildSaving childSaving : childSavings) {
            Saving saving = savingMap.get(childSaving.getSavingId());

            if (saving == null) {
                continue;
            }

            List<SavingAccountAssetInfo> matchedAccounts =
                    accountMap.getOrDefault(saving.getName(), List.of());

            for (SavingAccountAssetInfo matchedAccount : matchedAccounts) {
                responses.add(new SavingAssetItemResponse(
                        saving.getId(),
                        matchedAccount.accountNumber(),
                        saving.getName(),
                        matchedAccount.balance(),
                        matchedAccount.interestRate(),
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

    private ActiveLoanAssetItemResponse toActiveLoanResponse(ChildLoan loan) {
        return new ActiveLoanAssetItemResponse(
                loan.getId(),
                loan.getName(),
                loan.getJoinedAt().toLocalDate(),
                loan.getRemainingAmount()
        );
    }

    private PendingLoanAssetItemResponse toPendingLoanResponse(ChildLoan loan) {
        return new PendingLoanAssetItemResponse(
                loan.getId(),
                loan.getName(),
                loan.getPrincipalAmount(),
                loan.getCreatedAt().toLocalDate()
        );
    }
}
