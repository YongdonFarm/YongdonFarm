package site.yongdonfarm.deposit.entity;

import jakarta.persistence.*;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import site.yongdonfarm.common.entity.BaseEntity;
import site.yongdonfarm.user.entity.User;

import java.time.LocalDate;

import static jakarta.persistence.FetchType.LAZY;
import static jakarta.persistence.GenerationType.IDENTITY;
import static lombok.AccessLevel.PRIVATE;
import static lombok.AccessLevel.PROTECTED;

@Entity
@Getter
@Table(name = "child_deposit")
@NoArgsConstructor(access = PROTECTED)
public class ChildDeposit extends BaseEntity {

    @Id
    @GeneratedValue(strategy = IDENTITY)
    @Column(name = "child_deposit_id")
    private Long id;

    @ManyToOne(fetch = LAZY)
    @JoinColumn(name = "child_id", nullable = false)
    private User child;

    @Column(name = "deposit_id", nullable = false)
    private Long depositId;

    @Column(name = "start_date", nullable = false)
    private LocalDate startDate;

    @Column(name = "end_date", nullable = false)
    private LocalDate endDate;

    @Column(name = "regist_amount", nullable = false)
    private Integer registAmount;

    @Column(name = "reward_item", columnDefinition = "TEXT")
    private String rewardItem;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private DepositStatus status;

    @Column(name = "sign_image_url", nullable = false)
    private String signImageUrl;

    @Builder(access = PRIVATE)
    private ChildDeposit(User child, Long depositId,
                         LocalDate startDate, LocalDate endDate,
                         Integer registAmount, String rewardItem,
                         DepositStatus status, String signImageUrl) {
        this.child = child;
        this.depositId = depositId;
        this.startDate = startDate;
        this.endDate = endDate;
        this.registAmount = registAmount;
        this.rewardItem = rewardItem;
        this.status = status;
        this.signImageUrl = signImageUrl;
    }

    public static ChildDeposit createChildDeposit(User child, Long depositId,
                                                  LocalDate startDate, LocalDate endDate,
                                                  Integer registAmount, String rewardItem,
                                                  String signImageUrl) {
        return ChildDeposit.builder()
                .child(child)
                .depositId(depositId)
                .startDate(startDate)
                .endDate(endDate)
                .registAmount(registAmount)
                .rewardItem(rewardItem)
                .status(DepositStatus.ACTIVE)
                .signImageUrl(signImageUrl)
                .build();
    }

    public void updateRewardItem(String rewardItem) {
        this.rewardItem = rewardItem;
    }

    public void deleteRewardItem() {
        this.rewardItem = null;
    }

    public void terminate() {
        this.status = DepositStatus.TERMINATED;
    }

    public void complete() {
        this.status = DepositStatus.COMPLETE;
    }
}