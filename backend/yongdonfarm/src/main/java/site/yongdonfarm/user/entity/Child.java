package site.yongdonfarm.user.entity;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import site.yongdonfarm.common.entity.BaseEntity;

import static jakarta.persistence.FetchType.LAZY;

@Entity
@Getter
@Table(name = "child")
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Child extends BaseEntity {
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

    @Column(name = "credit_score", nullable = false)
    private Integer creditScore;

    @Column(name = "review_score", nullable = false)
    private Integer reviewScore;

    @Column(name = "loan_rate", nullable = false)
    private Integer loanRate;

    @Builder(access = AccessLevel.PRIVATE)
    private Child(User childUser, User parent, Long amount, Integer paymentDay,
                  Integer creditScore, Integer reviewScore, Integer loanRate) {
        this.childUser = childUser;
        this.parent = parent;
        this.amount = amount;
        this.paymentDay = paymentDay;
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
                .creditScore(500)
                .reviewScore(3)
                .loanRate(0)
                .build();
    }

    public void connectParent(User parent) {
        this.parent = parent;
    }
}
