package site.yongdonfarm.external.ssafy.enums;

import lombok.Getter;
import lombok.RequiredArgsConstructor;

@Getter
@RequiredArgsConstructor
public enum TransactionSortType {

    LATEST("DESC"),
    OLDEST("ASC");

    private final String ssafyCode;
}
