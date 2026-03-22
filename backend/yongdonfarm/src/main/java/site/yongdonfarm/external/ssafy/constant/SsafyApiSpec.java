package site.yongdonfarm.external.ssafy.constant;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum SsafyApiSpec {

    // Member
    CREATE_MEMBER(
            "member",
            "/member"
    ),
    SEARCH_MEMBER(
            "memberSearch",
            "/member/search"
    ),

    // Demand Deposit
    CREATE_DEMAND_DEPOSIT(
            "createDemandDeposit",
            "/edu/demandDeposit/createDemandDeposit"
    ),
    CREATE_DEMAND_DEPOSIT_ACCOUNT(
            "createDemandDepositAccount",
            "/edu/demandDeposit/createDemandDepositAccount"
    ),
    INQUIRE_DEMAND_DEPOSIT_ACCOUNT_LIST(
            "inquireDemandDepositAccountList",
            "/edu/demandDeposit/inquireDemandDepositAccountList"
    ),
    INQUIRE_DEMAND_DEPOSIT_ACCOUNT(
            "inquireDemandDepositAccount",
            "/edu/demandDeposit/inquireDemandDepositAccount"
    ),
    INQUIRE_DEMAND_DEPOSIT_ACCOUNT_HOLDER_NAME(
            "inquireDemandDepositAccountHolderName",
            "/edu/demandDeposit/inquireDemandDepositAccountHolderName"
    ),
    INQUIRE_DEMAND_DEPOSIT_ACCOUNT_BALANCE(
            "inquireDemandDepositAccountBalance",
            "/edu/demandDeposit/inquireDemandDepositAccountBalance"
    ),
    UPDATE_DEMAND_DEPOSIT_ACCOUNT_WITHDRAWAL(
            "updateDemandDepositAccountWithdrawal",
            "/edu/demandDeposit/updateDemandDepositAccountWithdrawal"
    ),
    UPDATE_DEMAND_DEPOSIT_ACCOUNT_DEPOSIT(
            "updateDemandDepositAccountDeposit",
            "/edu/demandDeposit/updateDemandDepositAccountDeposit"
    ),
    UPDATE_DEMAND_DEPOSIT_ACCOUNT_TRANSFER(
            "updateDemandDepositAccountTransfer",
            "/edu/demandDeposit/updateDemandDepositAccountTransfer"
    ),
    INQUIRE_TRANSACTION_HISTORY_LIST(
            "inquireTransactionHistoryList",
            "/edu/demandDeposit/inquireTransactionHistoryList"
    ),
    INQUIRE_TRANSACTION_HISTORY(
            "inquireTransactionHistory",
            "/edu/demandDeposit/inquireTransactionHistory"
    ),

    // Deposit
    CREATE_DEPOSIT_PRODUCT(
            "createDepositProduct",
                    "/edu/deposit/createDepositProduct"
    ),
    INQUIRE_DEPOSIT_PRODUCTS(
            "inquireDepositProducts",
            "/edu/deposit/inquireDepositProducts"
    ),
    CREATE_DEPOSIT_ACCOUNT(
            "createDepositAccount",
            "/edu/deposit/createDepositAccount"
    ),
    INQUIRE_DEPOSIT_INFO_LIST(
            "inquireDepositInfoList",
            "/edu/deposit/inquireDepositInfoList"
    ),
    INQUIRE_DEPOSIT_INFO_DETAIL(
            "inquireDepositInfoDetail",
            "/edu/deposit/inquireDepositInfoDetail"
    ),
    INQUIRE_DEPOSIT_PAYMENT(
            "inquireDepositPayment",
            "/edu/deposit/inquireDepositPayment"
    ),
    INQUIRE_DEPOSIT_EXPIRY_INTEREST(
            "inquireDepositExpiryInterest",
            "/edu/deposit/inquireDepositExpiryInterest"
    ),
    INQUIRE_DEPOSIT_EARLY_TERMINATION_INTEREST(
            "inquireDepositEarlyTerminationInterest",
            "/edu/deposit/inquireDepositEarlyTerminationInterest"
    ),
    DELETE_DEPOSIT_ACCOUNT(
            "deleteDepositAccount",
            "/edu/deposit/deleteDepositAccount"
    ),

    // Saving
    CREATE_SAVING_PRODUCT(
            "createProduct",
            "/edu/savings/createProduct"
    ),
    INQUIRE_SAVING_PRODUCTS(
            "inquireSavingsProducts",
            "/edu/savings/inquireSavingsProducts"
    ),
    CREATE_SAVING_ACCOUNT(
            "createAccount",
            "/edu/savings/createAccount"
    ),
    INQUIRE_SAVING_ACCOUNT_LIST(
            "inquireAccountList",
            "/edu/savings/inquireAccountList"
    ),
    INQUIRE_SAVING_ACCOUNT(
            "inquireAccount",
            "/edu/savings/inquireAccount"
    ),
    INQUIRE_SAVING_PAYMENT(
            "inquirePayment",
            "/edu/savings/inquirePayment"
    ),
    INQUIRE_SAVING_EXPIRY_INTEREST(
            "inquireExpiryInterest",
            "/edu/savings/inquireExpiryInterest"
    ),
    INQUIRE_SAVING_EARLY_TERMINATION_INTEREST(
            "inquireEarlyTerminationInterest",
            "/edu/savings/inquireEarlyTerminationInterest"
    ),
    DELETE_SAVING_ACCOUNT(
            "deleteAccount",
            "/edu/savings/deleteAccount"
    ),

    TEMP("TEMP", "/temp");

    private final String apiName;
    private final String path;
}
