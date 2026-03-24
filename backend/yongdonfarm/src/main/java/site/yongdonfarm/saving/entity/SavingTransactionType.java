package site.yongdonfarm.saving.entity;

import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.saving.dto.response.SavingTransactionItemResponse;

import java.util.List;

public enum SavingTransactionType {
    ALL {
        @Override
        public List<SavingTransactionItemResponse> filter(List<SavingTransactionItemResponse> transactions) {
            return transactions;
        }
    },
    DEPOSIT {
        @Override
        public List<SavingTransactionItemResponse> filter(List<SavingTransactionItemResponse> transactions) {
            return transactions.stream()
                    .filter(transaction -> transaction.amount() > 0)
                    .toList();
        }
    },
    WITHDRAW {
        @Override
        public List<SavingTransactionItemResponse> filter(List<SavingTransactionItemResponse> transactions) {
            return transactions.stream()
                    .filter(transaction -> transaction.amount() < 0)
                    .toList();
        }
    };

    public abstract List<SavingTransactionItemResponse> filter(List<SavingTransactionItemResponse> transactions);

    public static SavingTransactionType from(String type) {
        try {
            return SavingTransactionType.valueOf(type.toUpperCase());
        } catch (IllegalArgumentException | NullPointerException e) {
            throw new GlobalException(ErrorCode.INVALID_TRANSACTION_TYPE);
        }
    }
}
