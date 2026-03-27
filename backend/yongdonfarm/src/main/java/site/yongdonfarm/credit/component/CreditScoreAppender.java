package site.yongdonfarm.credit.component;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import site.yongdonfarm.credit.entity.ChangeType;
import site.yongdonfarm.credit.entity.CreditScore;
import site.yongdonfarm.credit.entity.EventType;
import site.yongdonfarm.credit.repository.CreditScoreRepository;
import site.yongdonfarm.user.entity.Child;

@Component
@RequiredArgsConstructor
public class CreditScoreAppender {

    private static final int MIN_CREDIT_SCORE = 0;
    private static final int MAX_CREDIT_SCORE = 1000;

    private final CreditScoreRepository creditScoreRepository;

    public void append(
            Child child,
            int scoreDelta,
            EventType eventType,
            Long eventId
    ) {
        int beforeScore = child.getCreditScore();
        int afterScore = clamp(beforeScore + scoreDelta);
        int appliedDelta = afterScore - beforeScore;

        if (appliedDelta == 0) {
            return;
        }

        child.updateCreditScore(afterScore);

        ChangeType changeType = appliedDelta > 0
                ? ChangeType.INCREASE
                : ChangeType.DECREASE;

        CreditScore creditScore = CreditScore.createCreditScore(
                child.getChildUser(),
                changeType,
                appliedDelta,
                beforeScore,
                eventType,
                eventId
        );

        creditScoreRepository.save(creditScore);
    }

    private int clamp(int score) {
        return Math.max(MIN_CREDIT_SCORE, Math.min(MAX_CREDIT_SCORE, score));
    }
}
