package site.yongdonfarm.parent.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.demand_deposit.constant.MoneyTransferType;
import site.yongdonfarm.demand_deposit.dto.DemandDepositInfo;
import site.yongdonfarm.demand_deposit.reader.DemandDepositReader;
import site.yongdonfarm.demand_deposit.reader.DemandDepositTransactionReader;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.InquireTransactionHistoryListResponse;
import site.yongdonfarm.external.ssafy.dto.response.demand_deposit.payload.InquireTransactionHistoryRec;
import site.yongdonfarm.external.ssafy.enums.TransactionFilterType;
import site.yongdonfarm.parent.dto.request.AllowanceSearchRequest;
import site.yongdonfarm.parent.dto.response.AllowancePaymentItemResponse;
import site.yongdonfarm.parent.dto.response.AllowanceSearchResponse;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.entity.User;
import site.yongdonfarm.user.repository.ChildRepository;
import site.yongdonfarm.user.repository.UserRepository;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ParentAllowanceHistoryService {

    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.BASIC_ISO_DATE;

    private final ChildRepository childRepository;
    private final UserRepository userRepository;
    private final DemandDepositReader demandDepositReader;
    private final DemandDepositTransactionReader demandDepositTransactionReader;

    public AllowanceSearchResponse search(Long parentId, Long childId, AllowanceSearchRequest request) {
        validateDateRange(request.dateFrom(), request.dateTo());

        Child child = childRepository.findByIdAndParent_Id(childId, parentId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_NOT_FOUND));

        User parent = userRepository.findById(parentId)
                .orElseThrow(() -> new GlobalException(ErrorCode.USER_NOT_FOUND));

        DemandDepositInfo parentDemandDeposit = demandDepositReader.read(parent.getUserKey());
        DemandDepositInfo childDemandDeposit = demandDepositReader.read(child.getChildUser().getUserKey());

        InquireTransactionHistoryListResponse response = demandDepositTransactionReader.read(
                parent.getUserKey(),
                parentDemandDeposit.accountNumber(),
                format(request.dateFrom()),
                format(request.dateTo()),
                TransactionFilterType.WITHDRAW,
                request.sort()
        );

        List<AllowancePaymentItemResponse> paymentList = response.rec().list().stream()
                .filter(rec -> isAllowanceTransfer(rec, childDemandDeposit.accountNumber()))
                .map(this::toResponse)
                .toList();

        return new AllowanceSearchResponse(paymentList);
    }

    private void validateDateRange(LocalDate dateFrom, LocalDate dateTo) {
        if (dateFrom.isAfter(dateTo)) {
            throw new GlobalException(ErrorCode.INVALID_DATE_RANGE);
        }
    }

    private String format(LocalDate date) {
        return date.format(DATE_FORMATTER);
    }

    private boolean isAllowanceTransfer(InquireTransactionHistoryRec rec, String childAccountNo) {
        return MoneyTransferType.ALLOWANCE.getMemo().equals(rec.transactionSummary())
                && childAccountNo.equals(rec.transactionAccountNo());
    }

    private AllowancePaymentItemResponse toResponse(InquireTransactionHistoryRec rec) {
        return new AllowancePaymentItemResponse(
                rec.transactionSummary(),
                Long.parseLong(rec.transactionBalance()),
                rec.transactionDate(),
                Long.parseLong(rec.transactionAfterBalance())
        );
    }
}
