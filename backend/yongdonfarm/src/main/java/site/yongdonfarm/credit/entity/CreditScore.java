package site.yongdonfarm.credit.entity;

import jakarta.persistence.*;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import site.yongdonfarm.common.entity.BaseEntity;
import site.yongdonfarm.user.entity.User;

import static jakarta.persistence.FetchType.LAZY;
import static jakarta.persistence.GenerationType.IDENTITY;
import static lombok.AccessLevel.PROTECTED;

@Entity
@Getter
@Table(name = "credit_score")
@NoArgsConstructor(access = PROTECTED)
public class CreditScore extends BaseEntity {

    @Id
    @GeneratedValue(strategy = IDENTITY)
    @Column(name = "credit_score_id")
    private Long id;

    @ManyToOne(fetch = LAZY)
    @JoinColumn(name = "child_id", nullable = false)
    private User child;

    @Enumerated(EnumType.STRING)
    @Column(name = "change_type", nullable = false)
    private ChangeType changeType;

    @Column(name = "score_delta", nullable = false)
    private Integer scoreDelta;

    @Column(name = "before_score", nullable = false)
    private Integer beforeScore;

    @Enumerated(EnumType.STRING)
    @Column(name = "event_type", nullable = false)
    private EventType eventType;

    @Column(name = "event_id", nullable = false)
    private Long eventId;

    @Builder(access = lombok.AccessLevel.PRIVATE)
    private CreditScore(User child, ChangeType changeType, Integer scoreDelta,
                        Integer beforeScore, EventType eventType, Long eventId) {
        this.child = child;
        this.changeType = changeType;
        this.scoreDelta = scoreDelta;
        this.beforeScore = beforeScore;
        this.eventType = eventType;
        this.eventId = eventId;
    }

    public static CreditScore createCreditScore(User child, ChangeType changeType, Integer scoreDelta,
                                     Integer beforeScore, EventType eventType, Long eventId) {
        return CreditScore.builder()
                .child(child)
                .changeType(changeType)
                .scoreDelta(scoreDelta)
                .beforeScore(beforeScore)
                .eventType(eventType)
                .eventId(eventId)
                .build();
    }
}