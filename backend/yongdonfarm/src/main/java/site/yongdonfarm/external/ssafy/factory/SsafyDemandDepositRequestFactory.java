package site.yongdonfarm.external.ssafy.factory;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import site.yongdonfarm.external.ssafy.config.SsafyBankProperties;
import site.yongdonfarm.external.ssafy.dto.request.demand_deposit.*;

import static site.yongdonfarm.external.ssafy.constant.SsafyApiSpec.*;

@Component
@RequiredArgsConstructor
public class SsafyDemandDepositRequestFactory {
    private final SsafyBankProperties properties;
    private final SsafyCommonFactory ssafyCommonFactory;

    public CreateDemandDepositRequest createDemandDeposit(
            String accountName,
            String accountDescription
    ) {
        return new CreateDemandDepositRequest(
                ssafyCommonFactory.create(CREATE_DEMAND_DEPOSIT),
                properties.institutionCode(),
                accountName,
                accountDescription
        );
    }

    public CreateDemandDepositAccountRequest createDemandDepositAccount(
            String userKey,
            String accountTypeUniqueNo
    ) {
        return new CreateDemandDepositAccountRequest(
                ssafyCommonFactory.create(CREATE_DEMAND_DEPOSIT_ACCOUNT, userKey),
                accountTypeUniqueNo
        );
    }

    public InquireDemandDepositAccountListRequest inquireAccountList(String userKey) {
        return new InquireDemandDepositAccountListRequest(
                ssafyCommonFactory.create(
                        INQUIRE_DEMAND_DEPOSIT_ACCOUNT_LIST,
                        userKey
                )
        );
    }

    public InquireDemandDepositAccountRequest inquireAccount(
            String userKey,
            String accountNo
    ) {
        return new InquireDemandDepositAccountRequest(
                ssafyCommonFactory.create(INQUIRE_DEMAND_DEPOSIT_ACCOUNT, userKey),
                accountNo
        );
    }

    public InquireDemandDepositAccountHolderNameRequest inquireAccountHolderName(
            String userKey,
            String accountNo
    ) {
        return new InquireDemandDepositAccountHolderNameRequest(
                ssafyCommonFactory.create(
                        INQUIRE_DEMAND_DEPOSIT_ACCOUNT_HOLDER_NAME,
                        userKey
                ),
                accountNo
        );
    }

    public InquireDemandDepositAccountBalanceRequest inquireAccountBalance(
            String userKey,
            String accountNo
    ) {
        return new InquireDemandDepositAccountBalanceRequest(
                ssafyCommonFactory.create(
                        INQUIRE_DEMAND_DEPOSIT_ACCOUNT_BALANCE,
                        userKey
                ),
                accountNo
        );
    }

    public UpdateDemandDepositAccountWithdrawalRequest withdraw(
            String userKey,
            String accountNo,
            String transactionBalance,
            String transactionSummary
    ) {
        return new UpdateDemandDepositAccountWithdrawalRequest(
                ssafyCommonFactory.create(
                        UPDATE_DEMAND_DEPOSIT_ACCOUNT_WITHDRAWAL,
                        userKey
                ),
                accountNo,
                transactionBalance,
                transactionSummary
        );
    }

    public UpdateDemandDepositAccountDepositRequest deposit(
            String userKey,
            String accountNo,
            String transactionBalance,
            String transactionSummary
    ) {
        return new UpdateDemandDepositAccountDepositRequest(
                ssafyCommonFactory.create(
                        UPDATE_DEMAND_DEPOSIT_ACCOUNT_DEPOSIT,
                        userKey
                ),
                accountNo,
                transactionBalance,
                transactionSummary
        );
    }

    public UpdateDemandDepositAccountTransferRequest transfer(
            String userKey,
            String depositAccountNo,
            String depositTransactionSummary,
            String transactionBalance,
            String withdrawalAccountNo,
            String withdrawalTransactionSummary
    ) {
        return new UpdateDemandDepositAccountTransferRequest(
                ssafyCommonFactory.create(
                        UPDATE_DEMAND_DEPOSIT_ACCOUNT_TRANSFER,
                        userKey
                ),
                depositAccountNo,
                depositTransactionSummary,
                transactionBalance,
                withdrawalAccountNo,
                withdrawalTransactionSummary
        );
    }

    public InquireTransactionHistoryListRequest inquireTransactionHistoryList(
            String userKey,
            String accountNo,
            String startDate,
            String endDate,
            String transactionType,
            String orderByType
    ) {
        return new InquireTransactionHistoryListRequest(
                ssafyCommonFactory.create(
                        INQUIRE_TRANSACTION_HISTORY_LIST,
                        userKey
                ),
                accountNo,
                startDate,
                endDate,
                transactionType,
                orderByType
        );
    }

    public InquireTransactionHistoryRequest inquireTransactionHistory(
            String userKey,
            String accountNo,
            String transactionUniqueNo
    ) {
        return new InquireTransactionHistoryRequest(
                ssafyCommonFactory.create(
                        INQUIRE_TRANSACTION_HISTORY,
                        userKey
                ),
                accountNo,
                transactionUniqueNo
        );
    }
}
