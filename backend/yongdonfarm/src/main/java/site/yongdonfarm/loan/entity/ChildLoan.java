package site.yongdonfarm.loan.entity;

import jakarta.persistence.*;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import site.yongdonfarm.common.entity.BaseEntity;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.user.entity.User;

import java.time.LocalDateTime;

import static jakarta.persistence.FetchType.LAZY;
import static jakarta.persistence.GenerationType.IDENTITY;
import static lombok.AccessLevel.PRIVATE;
import static lombok.AccessLevel.PROTECTED;

@Entity
@Getter
@Table(name = "child_loan")
@NoArgsConstructor(access = PROTECTED)
public class ChildLoan extends BaseEntity {

    @Id
    @GeneratedValue(strategy = IDENTITY)
    @Column(name = "child_loan_id")
    private Long id;

    @ManyToOne(fetch = LAZY)
    @JoinColumn(name = "parent_id", nullable = false)
    private User parent;

    @ManyToOne(fetch = LAZY)
    @JoinColumn(name = "child_id", nullable = false)
    private User child;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "principal_amount", nullable = false)
    private Long principalAmount;

    @Column(name = "rate", nullable = false)
    private Integer rate;

    @Column(name = "remaining_amount", nullable = false)
    private Long remainingAmount;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private LoanStatus status;

    @Column(name = "joined_at", nullable = false)
    private LocalDateTime joinedAt;

    @Column(name = "sign_image_url", nullable = false)
    private String signImageUrl;

    @Builder(access = PRIVATE)
    private ChildLoan(User parent, User child, String name,
                      Long principalAmount, Integer rate,
                      Long remainingAmount, LoanStatus status,
                      LocalDateTime joinedAt, String signImageUrl) {
        this.parent = parent;
        this.child = child;
        this.name = name;
        this.principalAmount = principalAmount;
        this.rate = rate;
        this.remainingAmount = remainingAmount;
        this.status = status;
        this.joinedAt = joinedAt;
        this.signImageUrl = signImageUrl;
    }

    public static ChildLoan createChildLoan(User parent, User child,
                                           String name,
                                           Long principalAmount, Integer rate,
                                           String signImageUrl) {
        return ChildLoan.builder()
                .parent(parent)
                .child(child)
                .name(name)
                .principalAmount(principalAmount)
                .rate(rate)
                .remainingAmount(principalAmount)
                .status(LoanStatus.WAIT)
                .joinedAt(LocalDateTime.now())
                .signImageUrl(signImageUrl)
                .build();
    }

    public void approve() {
        this.status = LoanStatus.ACTIVE;
    }

    public void repay(Long amount) {
        if (amount <= 0) {
            throw new GlobalException(ErrorCode.INVALID_TRANSFER_ACCOUNT);
        }

        if (amount > this.remainingAmount) {
            throw new GlobalException(ErrorCode.INVALID_TRANSFER_ACCOUNT);
        }

        this.remainingAmount -= amount;

        if (this.remainingAmount == 0) {
            this.status = LoanStatus.COMPLETE;
        }
    }
}