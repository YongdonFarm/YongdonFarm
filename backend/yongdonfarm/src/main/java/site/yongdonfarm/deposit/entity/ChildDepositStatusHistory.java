package site.yongdonfarm.deposit.entity;

import jakarta.persistence.*;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import site.yongdonfarm.common.entity.BaseEntity;

import static jakarta.persistence.FetchType.LAZY;
import static jakarta.persistence.GenerationType.IDENTITY;
import static lombok.AccessLevel.PRIVATE;
import static lombok.AccessLevel.PROTECTED;

@Entity
@Getter
@Table(name = "child_deposit_status_history")
@NoArgsConstructor(access = PROTECTED)
public class ChildDepositStatusHistory extends BaseEntity {

    @Id
    @GeneratedValue(strategy = IDENTITY)
    @Column(name = "child_deposit_status_history_id")
    private Long id;

    @ManyToOne(fetch = LAZY)
    @JoinColumn(name = "child_deposit_id", nullable = false)
    private ChildDeposit childDeposit;

    @Enumerated(EnumType.STRING)
    @Column(name = "curr_status", nullable = false)
    private DepositStatus currStatus;

    @Builder(access = PRIVATE)
    private ChildDepositStatusHistory(ChildDeposit childDeposit,
                                      DepositStatus currStatus) {
        this.childDeposit = childDeposit;
        this.currStatus = currStatus;
    }

    public static ChildDepositStatusHistory createChildDepositStatusHistory(ChildDeposit childDeposit,
                                                   DepositStatus currStatus) {
        return ChildDepositStatusHistory.builder()
                .childDeposit(childDeposit)
                .currStatus(currStatus)
                .build();
    }
}