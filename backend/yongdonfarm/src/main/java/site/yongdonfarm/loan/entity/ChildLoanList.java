package site.yongdonfarm.loan.entity;

import jakarta.persistence.*;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import site.yongdonfarm.common.entity.BaseEntity;

import java.time.LocalDateTime;

import static jakarta.persistence.FetchType.LAZY;
import static jakarta.persistence.GenerationType.IDENTITY;
import static lombok.AccessLevel.PRIVATE;
import static lombok.AccessLevel.PROTECTED;

@Entity
@Getter
@Table(name = "child_loan_list")
@NoArgsConstructor(access = PROTECTED)
public class ChildLoanList extends BaseEntity {

    @Id
    @GeneratedValue(strategy = IDENTITY)
    @Column(name = "child_loan_list_id")
    private Long id;

    @ManyToOne(fetch = LAZY)
    @JoinColumn(name = "child_loan_id", nullable = false)
    private ChildLoan childLoan;

    @Column(name = "amount", nullable = false)
    private Long amount;

    @Column(name = "remaining_amount", nullable = false)
    private Long remainingAmount;

    @Column(name = "trade_at", nullable = false)
    private LocalDateTime tradeAt;

    @Builder(access = PRIVATE)
    private ChildLoanList(ChildLoan childLoan, Long amount,
                          Long remainingAmount, LocalDateTime tradeAt) {
        this.childLoan = childLoan;
        this.amount = amount;
        this.remainingAmount = remainingAmount;
        this.tradeAt = tradeAt;
    }

    public static ChildLoanList createChildLoanList(ChildLoan childLoan, Long amount, Long remainingAmount) {
        return ChildLoanList.builder()
                .childLoan(childLoan)
                .amount(amount)
                .remainingAmount(remainingAmount)
                .tradeAt(LocalDateTime.now())
                .build();
    }
}