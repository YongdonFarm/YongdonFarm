package site.yongdonfarm.saving.entity;

import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.saving.dto.response.SavingTransactionItemResponse;

import java.util.Comparator;
import java.util.List;

public enum SavingTransactionSort {
    LATEST(Comparator
            .comparing(SavingTransactionItemResponse::tradeAt)
            .thenComparing(SavingTransactionItemResponse::transactionId)
            .reversed()),

    OLDEST(Comparator
            .comparing(SavingTransactionItemResponse::tradeAt)
            .thenComparing(SavingTransactionItemResponse::transactionId));

    private final Comparator<SavingTransactionItemResponse> comparator;

    SavingTransactionSort(Comparator<SavingTransactionItemResponse> comparator) {
        this.comparator = comparator;
    }

    public List<SavingTransactionItemResponse> sort(List<SavingTransactionItemResponse> transactions) {
        return transactions.stream()
                .sorted(comparator)
                .toList();
    }

    public static SavingTransactionSort from(String sort) {
        try {
            return SavingTransactionSort.valueOf(sort.toUpperCase());
        } catch (IllegalArgumentException | NullPointerException e) {
            throw new GlobalException(ErrorCode.INVALID_SORT_TYPE);
        }
    }
}
