package site.yongdonfarm.credit.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.credit.dto.response.CreditEventInfo;
import site.yongdonfarm.credit.dto.response.CreditHistoryListResponse;
import site.yongdonfarm.credit.dto.response.CreditHistoryResponse;
import site.yongdonfarm.credit.entity.ChangeType;
import site.yongdonfarm.credit.entity.CreditScore;
import site.yongdonfarm.credit.entity.EventType;
import site.yongdonfarm.credit.repository.CreditScoreRepository;
import site.yongdonfarm.deposit.repository.ChildDepositRepository;
import site.yongdonfarm.loan.repository.ChildLoanRepository;
import site.yongdonfarm.saving.repository.ChildSavingRepository;
import site.yongdonfarm.user.entity.User;
import site.yongdonfarm.user.repository.UserRepository;

import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;


@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CreditService {

    private static final DateTimeFormatter DATE_FORMATTER = DateTimeFormatter.ofPattern("yyyy.MM.dd");

    private final UserRepository userRepository;
    private final CreditScoreRepository creditScoreRepository;
    private final ChildSavingRepository childSavingRepository;
    private final ChildDepositRepository childDepositRepository;
    private final ChildLoanRepository childLoanRepository;

    public CreditHistoryListResponse getCreditHistories(Long childId, int page, int size) {
        if (page < 0 || size <= 0) {
            throw new GlobalException(ErrorCode.INVALID_PAGING_REQUEST);
        }

        User child = userRepository.findById(childId)
                .orElseThrow(() -> new GlobalException(ErrorCode.USER_NOT_FOUND));

        int offset = page * size;

        List<CreditScore> fetched = creditScoreRepository.findCreditScoresByChildId(
                child.getId(),
                offset,
                size + 1
        );

        boolean hasNext = fetched.size() > size;
        List<CreditScore> creditScores = hasNext ? fetched.subList(0, size) : fetched;

        List<Long> savingIds = extractEventIds(creditScores, EventType.SAVING);
        List<Long> depositIds = extractEventIds(creditScores, EventType.DEPOSIT);
        List<Long> loanIds = extractEventIds(creditScores, EventType.LOAN);

        Map<Long, CreditEventInfo> savingInfoMap = savingIds.isEmpty()
                ? Map.of()
                : childSavingRepository.findCreditEventInfosByChildSavingIds(savingIds)
                .stream()
                .collect(Collectors.toMap(CreditEventInfo::eventId, Function.identity()));

        Map<Long, CreditEventInfo> depositInfoMap = depositIds.isEmpty()
                ? Map.of()
                : childDepositRepository.findCreditEventInfosByChildDepositIds(depositIds)
                .stream()
                .collect(Collectors.toMap(CreditEventInfo::eventId, Function.identity()));

        Map<Long, CreditEventInfo> loanInfoMap = loanIds.isEmpty()
                ? Map.of()
                : childLoanRepository.findCreditEventInfosByChildLoanIds(loanIds)
                .stream()
                .collect(Collectors.toMap(CreditEventInfo::eventId, Function.identity()));

        List<CreditHistoryResponse> histories = creditScores.stream()
                .map(creditScore -> toResponse(creditScore, savingInfoMap, depositInfoMap, loanInfoMap))
                .toList();

        return new CreditHistoryListResponse(histories, hasNext);
    }

    private List<Long> extractEventIds(List<CreditScore> creditScores, EventType eventType) {
        return creditScores.stream()
                .filter(creditScore -> creditScore.getEventType() == eventType)
                .map(CreditScore::getEventId)
                .distinct()
                .toList();
    }

    private CreditHistoryResponse toResponse(
            CreditScore creditScore,
            Map<Long, CreditEventInfo> savingInfoMap,
            Map<Long, CreditEventInfo> depositInfoMap,
            Map<Long, CreditEventInfo> loanInfoMap
    ) {
        String description = buildDescription(creditScore, savingInfoMap, depositInfoMap, loanInfoMap);
        Integer afterScore = calculateAfterScore(
                creditScore.getBeforeScore(),
                creditScore.getScoreDelta(),
                creditScore.getChangeType()
        );

        return new CreditHistoryResponse(
                creditScore.getId(),
                creditScore.getCreatedAt().format(DATE_FORMATTER),
                creditScore.getChangeType(),
                creditScore.getScoreDelta(),
                description,
                creditScore.getBeforeScore(),
                afterScore
        );
    }

    private String buildDescription(
            CreditScore creditScore,
            Map<Long, CreditEventInfo> savingInfoMap,
            Map<Long, CreditEventInfo> depositInfoMap,
            Map<Long, CreditEventInfo> loanInfoMap
    ) {
        CreditEventInfo info = switch (creditScore.getEventType()) {
            case SAVING -> savingInfoMap.get(creditScore.getEventId());
            case DEPOSIT -> depositInfoMap.get(creditScore.getEventId());
            case LOAN -> loanInfoMap.get(creditScore.getEventId());
        };

        if (info == null) {
            return getDefaultDescription(creditScore.getEventType());
        }

        return info.productName() + " " + convertStatusText(creditScore.getEventType(), info.statusText());
    }

    private String getDefaultDescription(EventType eventType) {
        return switch (eventType) {
            case SAVING -> "적금 이벤트";
            case DEPOSIT -> "예금 이벤트";
            case LOAN -> "대출 이벤트";
        };
    }

    private Integer calculateAfterScore(Integer beforeScore, Integer scoreDelta, ChangeType changeType) {
        return switch (changeType) {
            case INCREASE -> beforeScore + scoreDelta;
            case DECREASE -> beforeScore - scoreDelta;
        };
    }

    private String convertStatusText(EventType eventType, String statusText) {
        return switch (eventType) {
            case SAVING -> convertSavingStatusText(statusText);
            case DEPOSIT -> convertDepositStatusText(statusText);
            case LOAN -> convertLoanStatusText(statusText);
        };
    }

    private String convertSavingStatusText(String statusText) {
        return switch (statusText) {
            case "ACTIVE" -> "적금 가입";
            case "COMPLETE" -> "적금 만기";
            case "TERMINATED" -> "적금 중도해지";
            default -> throw new GlobalException(ErrorCode.INVALID_CREDIT_STATUS);
        };
    }

    private String convertDepositStatusText(String statusText) {
        return switch (statusText) {
            case "ACTIVE" -> "예금 가입";
            case "COMPLETE" -> "예금 만기";
            case "TERMINATED" -> "예금 중도해지";
            default -> throw new GlobalException(ErrorCode.INVALID_CREDIT_STATUS);
        };
    }

    private String convertLoanStatusText(String statusText) {
        return switch (statusText) {
            case "WAIT" -> "대출 신청";
            case "ACTIVE" -> "대출 실행";
            case "OVERDUE" -> "대출 연체";
            case "COMPLETE" -> "대출 상환 완료";
            default -> throw new GlobalException(ErrorCode.INVALID_CREDIT_STATUS);
        };
    }
}

