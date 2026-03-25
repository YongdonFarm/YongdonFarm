package site.yongdonfarm.demand_deposit.constant;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum MoneyTransferType {

    ALLOWANCE("용돈입금"),
    LOAN_DEPOSIT("대출입금"),
    LOAN_WITHDRAW("대출출금");

    private final String memo;
}