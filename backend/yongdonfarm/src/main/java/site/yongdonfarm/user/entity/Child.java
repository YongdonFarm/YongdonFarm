package site.yongdonfarm.user.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import site.yongdonfarm.common.entity.BaseEntity;

import java.math.BigDecimal;
import java.math.RoundingMode;

import static jakarta.persistence.FetchType.LAZY;

@Entity
@Getter
@Table(name = "child")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Child extends BaseEntity {

    private static final int MIN_CREDIT_SCORE = 0;
    private static final int MAX_CREDIT_SCORE = 1000;

    @Id
    @Column(name = "child_id")
    private Long id;

    @MapsId
    @OneToOne(fetch = LAZY)
    @JoinColumn(name = "child_id")
    private User childUser;

    @ManyToOne(fetch = LAZY)
    @JoinColumn(name = "parent_id")
    private User parent;

    @Column(name = "amount", nullable = false)
    private Long amount;

    @Column(name = "payment_day", nullable = false)
    private Integer paymentDay;

    @Column(name = "allowance_set", nullable = false)
    private boolean allowanceSet;

    @Column(name = "credit_score", nullable = false)
    private Integer creditScore;

    @Column(name = "review_score", nullable = false, precision = 2, scale = 1)
    private BigDecimal reviewScore;

    @Column(name = "loan_rate", nullable = false)
    private Integer loanRate;

    @Builder(access = AccessLevel.PRIVATE)
    private Child(
            User childUser,
            User parent,
            Long amount,
            Integer paymentDay,
            boolean allowanceSet,
            Integer creditScore,
            BigDecimal reviewScore,
            Integer loanRate
    ) {
        this.childUser = childUser;
        this.parent = parent;
        this.amount = amount;
        this.paymentDay = paymentDay;
        this.allowanceSet = allowanceSet;
        this.creditScore = creditScore;
        this.reviewScore = reviewScore;
        this.loanRate = loanRate;
    }

    public static Child create(User childUser) {
        return Child.builder()
                .childUser(childUser)
                .parent(null)
                .amount(0L)
                .paymentDay(1)
                .allowanceSet(false)
                .creditScore(500)
                .reviewScore(BigDecimal.valueOf(0.0))
                .loanRate(0)
                .build();
    }

    public void connectParent(User parent) {
        this.parent = parent;
    }

    public void setAllowance(Long amount, Integer paymentDay) {
        this.amount = amount;
        this.paymentDay = paymentDay;
        this.allowanceSet = true;
    }

    public void updateReviewScore(BigDecimal reviewScore) {
        this.reviewScore = reviewScore.setScale(1, RoundingMode.HALF_UP);
    }

    public void updateLoanRate(Integer loanRate) {
        this.loanRate = loanRate;
    }

    public void updateCreditScore(int creditScore) {
        this.creditScore = Math.max(MIN_CREDIT_SCORE, Math.min(MAX_CREDIT_SCORE, creditScore));
    }
}
