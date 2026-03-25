package site.yongdonfarm.demand_deposit.constant;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum MoneyTransferType {

    ALLOWANCE("용돈입금"),
    LOAN("대출입금");

    private final String memo;
}