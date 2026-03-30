package site.yongdonfarm.credit.entity;

import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;

public enum EventType {
    SAVING("적금"),
    DEPOSIT("예금"),
    LOAN("대출");

    private final String label;

    EventType(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}