package site.yongdonfarm.saving.entity;

import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;

public enum SavingTransactionType {
    ALL,
    DEPOSIT,
    WITHDRAW;

    public static SavingTransactionType from(String type) {
        try {
            return SavingTransactionType.valueOf(type.toUpperCase());
        } catch (Exception e) {
            throw new GlobalException(ErrorCode.INVALID_TRANSACTION_TYPE);
        }
    }
}
