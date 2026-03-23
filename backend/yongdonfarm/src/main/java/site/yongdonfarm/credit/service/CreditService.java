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
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.entity.User;
import site.yongdonfarm.user.repository.ChildRepository;
import site.yongdonfarm.user.repository.UserRepository;

import java.time.LocalDateTime;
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
    private static final DateTimeFormatter CURSOR_FORMATTER = DateTimeFormatter.ISO_LOCAL_DATE_TIME;

    private final UserRepository userRepository;
    private final ChildRepository childRepository;
    private final CreditScoreRepository creditScoreRepository;
    private final ChildSavingRepository childSavingRepository;
    private final ChildDepositRepository childDepositRepository;
    private final ChildLoanRepository childLoanRepository;

    public CreditHistoryListResponse getCreditHistories(
            Long childId,
            String cursorCreatedAt,
            Long cursorId,
            int size
    ) {
        return getCreditHistoriesInternal(childId, cursorCreatedAt, cursorId, size);
    }

    public CreditHistoryListResponse getChildCreditHistories(
            Long parentUserId,
            Long childId,
            String cursorCreatedAt,
            Long cursorId,
            int size
    ) {
        validateParentOwnsChild(parentUserId, childId);
        return getCreditHistoriesInternal(childId, cursorCreatedAt, cursorId, size);
    }

    private void validateParentOwnsChild(Long parentUserId, Long childId) {
        Child child = childRepository.findById(childId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_NOT_FOUND));

        if (child.getParent() == null || !child.getParent().getId().equals(parentUserId)) {
            throw new GlobalException(ErrorCode.ACCESS_DENIED);
        }
    }

    public CreditHistoryListResponse getCreditHistoriesInternal(Long childId, String cursorCreatedAt, Long cursorId, int size) {
        if (size <= 0) {
            throw new GlobalException(ErrorCode.INVALID_PAGING_REQUEST);
        }

        User child = userRepository.findById(childId)
                .orElseThrow(() -> new GlobalException(ErrorCode.USER_NOT_FOUND));

        LocalDateTime parsedCursorCreatedAt = parseCursorCreatedAt(cursorCreatedAt);

        List<CreditScore> fetched = creditScoreRepository.findCreditScoresByChildWithCursor(
                child.getId(),
                parsedCursorCreatedAt,
                cursorId,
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
        String nextCursorCreatedAt = null;
        Long nextCursorValueId = null;

        if (hasNext && !creditScores.isEmpty()) {
            CreditScore last = creditScores.get(creditScores.size() - 1);
            nextCursorCreatedAt = last.getCreatedAt().format(CURSOR_FORMATTER);
            nextCursorValueId = last.getId();
        }

        return new CreditHistoryListResponse(
                histories,
                hasNext,
                nextCursorCreatedAt,
                nextCursorValueId
        );
    }

    private LocalDateTime parseCursorCreatedAt(String cursorCreatedAt) {
        if (cursorCreatedAt == null || cursorCreatedAt.isBlank()) {
            return null;
        }

        try {
            return LocalDateTime.parse(cursorCreatedAt, CURSOR_FORMATTER);
        } catch (Exception e) {
            throw new GlobalException(ErrorCode.INVALID_PAGING_REQUEST);
        }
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
        EventType eventType = creditScore.getEventType();

        CreditEventInfo info = switch (eventType) {
            case SAVING -> savingInfoMap.get(creditScore.getEventId());
            case DEPOSIT -> depositInfoMap.get(creditScore.getEventId());
            case LOAN -> loanInfoMap.get(creditScore.getEventId());
        };

        if (info == null) {
            return eventType.defaultDescription();
        }

        return info.productName() + " " + eventType.convertStatus(info.statusText());
    }


    private Integer calculateAfterScore(Integer beforeScore, Integer scoreDelta, ChangeType changeType) {
        return switch (changeType) {
            case INCREASE -> beforeScore + scoreDelta;
            case DECREASE -> beforeScore + scoreDelta;
        };
    }
}

