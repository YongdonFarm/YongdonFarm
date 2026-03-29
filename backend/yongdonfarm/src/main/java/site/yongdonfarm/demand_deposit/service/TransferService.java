package site.yongdonfarm.demand_deposit.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.ai.repository.AiChatCacheRepository;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.demand_deposit.dto.request.TransferRequest;
import site.yongdonfarm.demand_deposit.reader.DemandDepositAccountOwnershipReader;
import site.yongdonfarm.external.ssafy.client.SsafyDemandDepositClient;
import site.yongdonfarm.external.ssafy.dto.request.demand_deposit.UpdateDemandDepositAccountTransferRequest;
import site.yongdonfarm.external.ssafy.factory.SsafyDemandDepositRequestFactory;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;
import site.yongdonfarm.user.entity.Role;

@Service
@RequiredArgsConstructor
@Transactional
public class TransferService {

    private final DemandDepositAccountOwnershipReader demandDepositAccountOwnershipReader;
    private final SsafyDemandDepositRequestFactory ssafyDemandDepositRequestFactory;
    private final SsafyDemandDepositClient ssafyDemandDepositClient;
    private final AiChatCacheRepository aiChatCacheRepository;

    public void transfer(AuthenticatedUser authenticatedUser, TransferRequest request) {
        validateSameAccount(request);
        validateOwnedWithdrawalAccount(authenticatedUser.userKey(), request.withdrawalAccountNumber());

        UpdateDemandDepositAccountTransferRequest ssafyRequest =
                ssafyDemandDepositRequestFactory.transfer(
                        authenticatedUser.userKey(),
                        request.depositAccountNumber(),
                        request.depositMemo(),
                        String.valueOf(request.amount()),
                        request.withdrawalAccountNumber(),
                        request.withdrawalMemo()
                );

        ssafyDemandDepositClient.transfer(ssafyRequest);

        if (authenticatedUser.role() == Role.ROLE_CHILD) {
            aiChatCacheRepository.deleteTodayCacheAndLock(authenticatedUser.userId());
        }
    }

    private void validateSameAccount(TransferRequest request) {
        if (request.withdrawalAccountNumber().equals(request.depositAccountNumber())) {
            throw new GlobalException(ErrorCode.INVALID_TRANSFER_ACCOUNT);
        }
    }

    private void validateOwnedWithdrawalAccount(String userKey, String withdrawalAccountNumber) {
        boolean exists = demandDepositAccountOwnershipReader.exists(userKey, withdrawalAccountNumber);

        if (!exists) {
            throw new GlobalException(ErrorCode.FORBIDDEN_ACCOUNT_ACCESS);
        }
    }
}
