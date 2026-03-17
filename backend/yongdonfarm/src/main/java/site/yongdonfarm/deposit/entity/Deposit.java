package site.yongdonfarm.deposit.entity;

import jakarta.persistence.*;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import site.yongdonfarm.common.entity.BaseEntity;

import static jakarta.persistence.GenerationType.*;
import static lombok.AccessLevel.*;

@Entity
@Getter
@Table(name = "deposit")
@NoArgsConstructor(access = PROTECTED)
public class Deposit extends BaseEntity {

    @Id
    @GeneratedValue(strategy = IDENTITY)
    @Column(name = "deposit_id")
    private Long id;

    @Column(name = "deposit_product_id", nullable = false)
    private String depositProductId;

    @Column(name = "name")
    private String name;

    @Column(name = "description", nullable = false)
    private String description;

    @Column(name = "rate", nullable = false)
    private Integer rate;

    @Column(name = "deposit_feat", nullable = false)
    private String depositFeat;

    @Column(name = "min_amount", nullable = false)
    private Integer minAmount;

    @Column(name = "max_amount", nullable = false)
    private Integer maxAmount;

    @Column(name = "content", nullable = false)
    private String content;

    @Column(name = "period", nullable = false)
    private Integer period;

    @Column(name = "min_credit_score", nullable = false)
    private Integer minCreditScore;

    @Lob
    @Column(name = "terms", nullable = false, columnDefinition = "TEXT")
    private String terms;

    @Column(name = "interest_method_description", nullable = false)
    private String interestMethodDescription;

    @Column(name = "increase", nullable = false)
    private Integer increase;

    @Column(name = "decrease", nullable = false)
    private Integer decrease;

    @Builder(access = PRIVATE)
    private Deposit(String depositProductId, String name, String description, Integer rate,
                    String depositFeat, Integer minAmount, Integer maxAmount, String content,
                    Integer period, Integer minCreditScore, String terms, String interestMethodDescription,
                    Integer increase, Integer decrease) {
        this.depositProductId = depositProductId;
        this.name = name;
        this.description = description;
        this.rate = rate;
        this.depositFeat = depositFeat;
        this.minAmount = minAmount;
        this.maxAmount = maxAmount;
        this.content = content;
        this.period = period;
        this.minCreditScore = minCreditScore;
        this.terms = terms;
        this.interestMethodDescription = interestMethodDescription;
        this.increase = increase;
        this.decrease = decrease;
    }

    public static Deposit createDeposit(String depositProductId, String name, String description, Integer rate,
                                        String depositFeat, Integer minAmount, Integer maxAmount, String content,
                                        Integer period, Integer minCreditScore, String terms, String interestMethodDescription,
                                        Integer increase, Integer decrease) {
        return Deposit.builder()
                .depositProductId(depositProductId)
                .name(name)
                .description(description)
                .rate(rate)
                .depositFeat(depositFeat)
                .minAmount(minAmount)
                .maxAmount(maxAmount)
                .content(content)
                .period(period)
                .minCreditScore(minCreditScore)
                .terms(terms)
                .interestMethodDescription(interestMethodDescription)
                .increase(increase)
                .decrease(decrease)
                .build();
    }
}