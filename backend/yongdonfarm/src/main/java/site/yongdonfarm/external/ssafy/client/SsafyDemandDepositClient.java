package site.yongdonfarm.external.ssafy.client;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import site.yongdonfarm.external.ssafy.dto.request.demand_deposit.*;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.*;
import site.yongdonfarm.external.ssafy.validator.SsafyResponseValidator;

import static site.yongdonfarm.external.ssafy.constant.SsafyApiSpec.*;

@Component
public class SsafyDemandDepositClient extends SsafyHeaderClient {

    public SsafyDemandDepositClient(
            RestClient ssafyRestClient,
            ObjectMapper objectMapper,
            SsafyResponseValidator validator
    ) {
        super(ssafyRestClient, objectMapper, validator);
    }

    public CreateDemandDepositResponse createDemandDeposit(CreateDemandDepositRequest request) {
        return postAndValidate(
                CREATE_DEMAND_DEPOSIT,
                request,
                CreateDemandDepositResponse.class
        );
    }

    public CreateDemandDepositAccountResponse createDemandDepositAccount(
            CreateDemandDepositAccountRequest request
    ) {
        return postAndValidate(
                CREATE_DEMAND_DEPOSIT_ACCOUNT,
                request,
                CreateDemandDepositAccountResponse.class
        );
    }

    public InquireDemandDepositAccountListResponse inquireAccountList(
            InquireDemandDepositAccountListRequest request
    ) {
        return postAndValidate(
                INQUIRE_DEMAND_DEPOSIT_ACCOUNT_LIST,
                request,
                InquireDemandDepositAccountListResponse.class
        );
    }

    public InquireDemandDepositAccountResponse inquireAccount(
            InquireDemandDepositAccountRequest request
    ) {
        return postAndValidate(
                INQUIRE_DEMAND_DEPOSIT_ACCOUNT,
                request,
                InquireDemandDepositAccountResponse.class
        );
    }

    public InquireDemandDepositAccountHolderNameResponse inquireAccountHolderName(
            InquireDemandDepositAccountHolderNameRequest request
    ) {
        return postAndValidate(
                INQUIRE_DEMAND_DEPOSIT_ACCOUNT_HOLDER_NAME,
                request,
                InquireDemandDepositAccountHolderNameResponse.class
        );
    }

    public InquireDemandDepositAccountBalanceResponse inquireAccountBalance(
            InquireDemandDepositAccountBalanceRequest request
    ) {
        return postAndValidate(
                INQUIRE_DEMAND_DEPOSIT_ACCOUNT_BALANCE,
                request,
                InquireDemandDepositAccountBalanceResponse.class
        );
    }

    public UpdateDemandDepositAccountWithdrawalResponse withdraw(
            UpdateDemandDepositAccountWithdrawalRequest request
    ) {
        return postAndValidate(
                UPDATE_DEMAND_DEPOSIT_ACCOUNT_WITHDRAWAL,
                request,
                UpdateDemandDepositAccountWithdrawalResponse.class
        );
    }

    public UpdateDemandDepositAccountDepositResponse deposit(
            UpdateDemandDepositAccountDepositRequest request
    ) {
        return postAndValidate(
                UPDATE_DEMAND_DEPOSIT_ACCOUNT_DEPOSIT,
                request,
                UpdateDemandDepositAccountDepositResponse.class
        );
    }

    public UpdateDemandDepositAccountTransferResponse transfer(
            UpdateDemandDepositAccountTransferRequest request
    ) {
        return postAndValidate(
                UPDATE_DEMAND_DEPOSIT_ACCOUNT_TRANSFER,
                request,
                UpdateDemandDepositAccountTransferResponse.class
        );
    }

    public InquireTransactionHistoryListResponse inquireTransactionHistoryList(
            InquireTransactionHistoryListRequest request
    ) {
        return postAndValidate(
                INQUIRE_TRANSACTION_HISTORY_LIST,
                request,
                InquireTransactionHistoryListResponse.class
        );
    }

    public InquireTransactionHistoryResponse inquireTransactionHistory(
            InquireTransactionHistoryRequest request
    ) {
        return postAndValidate(
                INQUIRE_TRANSACTION_HISTORY,
                request,
                InquireTransactionHistoryResponse.class
        );
    }
}
