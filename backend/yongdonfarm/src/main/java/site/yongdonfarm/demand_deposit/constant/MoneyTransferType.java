package site.yongdonfarm.demand_deposit.constant;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum MoneyTransferType {

    ALLOWANCE("용돈입금"),
    QUEST_REWARD("심부름보상"),
    LOAN_DEPOSIT("대출입금"),
    LOAN_WITHDRAW("대출출금"),
    LOAN_REPAYMENT("대출상환");

    private final String memo;
}