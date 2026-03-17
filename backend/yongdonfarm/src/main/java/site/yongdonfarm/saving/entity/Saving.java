package site.yongdonfarm.saving.entity;

import jakarta.persistence.*;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import site.yongdonfarm.common.entity.BaseEntity;

import static jakarta.persistence.GenerationType.IDENTITY;
import static lombok.AccessLevel.PRIVATE;
import static lombok.AccessLevel.PROTECTED;

@Entity
@Getter
@Table(name = "saving")
@NoArgsConstructor(access = PROTECTED)
public class Saving extends BaseEntity {

    @Id
    @GeneratedValue(strategy = IDENTITY)
    @Column(name = "saving_id")
    private Long id;

    @Column(name = "saving_product_id", nullable = false)
    private String savingProductId;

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

    @Column(name = "terms", nullable = false, columnDefinition = "TEXT")
    private String terms;

    @Column(name = "interest_method_description", nullable = false)
    private String interestMethodDescription;

    @Column(name = "increase", nullable = false)
    private Integer increase;

    @Column(name = "decrease", nullable = false)
    private Integer decrease;

    @Builder(access = PRIVATE)
    private Saving(String savingProductId, String name, String description,
                   Integer rate, String depositFeat,
                   Integer minAmount, Integer maxAmount,
                   String content, Integer period,
                   Integer minCreditScore, String terms,
                   String interestMethodDescription,
                   Integer increase, Integer decrease) {
        this.savingProductId = savingProductId;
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

    public static Saving createSaving(String savingProductId, String name, String description,
                                Integer rate, String depositFeat,
                                Integer minAmount, Integer maxAmount,
                                String content, Integer period,
                                Integer minCreditScore, String terms,
                                String interestMethodDescription,
                                Integer increase, Integer decrease) {

        return Saving.builder()
                .savingProductId(savingProductId)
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