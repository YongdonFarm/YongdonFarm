package site.yongdonfarm.saving.entity;

import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;

public enum SavingTransactionSort {
    LATEST,
    OLDEST;

    public static SavingTransactionSort from(String sort) {
        try {
            return SavingTransactionSort.valueOf(sort.toUpperCase());
        } catch (Exception e) {
            throw new GlobalException(ErrorCode.INVALID_SORT_TYPE);
        }
    }
}
