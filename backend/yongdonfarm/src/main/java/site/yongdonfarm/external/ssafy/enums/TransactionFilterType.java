package site.yongdonfarm.external.ssafy.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum TransactionFilterType {

    ALL("A"),
    DEPOSIT("D"),
    WITHDRAW("W");

    private final String ssafyCode;
}
