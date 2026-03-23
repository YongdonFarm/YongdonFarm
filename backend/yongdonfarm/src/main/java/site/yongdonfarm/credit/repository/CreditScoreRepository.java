package site.yongdonfarm.credit.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import site.yongdonfarm.credit.entity.CreditScore;

import java.util.List;

public interface CreditScoreRepository extends JpaRepository<CreditScore, Long>, CreditScoreRepositoryCustom {
    List<CreditScore> findByChildIdOrderByCreatedAtDesc(Long childId);
}
