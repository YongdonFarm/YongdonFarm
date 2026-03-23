package site.yongdonfarm.credit.repository;

import site.yongdonfarm.credit.entity.CreditScore;

import java.time.LocalDateTime;
import java.util.List;

public interface CreditScoreRepositoryCustom {
    List<CreditScore> findCreditScoresByChildWithCursor(Long childId, LocalDateTime cursorCreatedAt, Long cursorId, int limit);
}
