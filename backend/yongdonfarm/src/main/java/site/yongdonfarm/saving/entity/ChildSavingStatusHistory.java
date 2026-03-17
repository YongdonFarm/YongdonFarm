package site.yongdonfarm.saving.entity;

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
@Table(name = "child_saving_status_history")
@NoArgsConstructor(access = PROTECTED)
public class ChildSavingStatusHistory extends BaseEntity {

    @Id
    @GeneratedValue(strategy = IDENTITY)
    @Column(name = "child_saving_status_history_id")
    private Long id;

    @ManyToOne(fetch = LAZY)
    @JoinColumn(name = "child_saving_id", nullable = false)
    private ChildSaving childSaving;

    @Enumerated(EnumType.STRING)
    @Column(name = "curr_status", nullable = false)
    private SavingStatus currStatus;

    @Builder(access = PRIVATE)
    private ChildSavingStatusHistory(ChildSaving childSaving,
                                     SavingStatus currStatus) {
        this.childSaving = childSaving;
        this.currStatus = currStatus;
    }

    public static ChildSavingStatusHistory createChildSavingStatusHistory(ChildSaving childSaving,
                                                  SavingStatus currStatus) {
        return ChildSavingStatusHistory.builder()
                .childSaving(childSaving)
                .currStatus(currStatus)
                .build();
    }
}
