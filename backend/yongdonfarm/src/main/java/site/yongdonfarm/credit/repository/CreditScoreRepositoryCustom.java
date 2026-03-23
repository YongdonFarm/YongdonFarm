package site.yongdonfarm.credit.repository;

import site.yongdonfarm.credit.entity.CreditScore;

import java.util.List;

public interface CreditScoreRepositoryCustom {
    List<CreditScore> findCreditScoresByChildId(Long childId, int offset, int limit);
}
