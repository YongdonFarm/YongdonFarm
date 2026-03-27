package site.yongdonfarm.quest.entity;

import jakarta.persistence.*;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import site.yongdonfarm.common.entity.BaseEntity;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.entity.User;

import java.time.LocalDateTime;

import static jakarta.persistence.FetchType.LAZY;
import static jakarta.persistence.GenerationType.IDENTITY;
import static lombok.AccessLevel.PRIVATE;
import static lombok.AccessLevel.PROTECTED;
import static site.yongdonfarm.quest.entity.QuestStatus.*;

@Entity
@Getter
@Table(name = "child_quest")
@NoArgsConstructor(access = PROTECTED)
public class ChildQuest extends BaseEntity {

    @Id
    @GeneratedValue(strategy = IDENTITY)
    @Column(name = "child_quest_id")
    private Long id;

    @ManyToOne(fetch = LAZY)
    @JoinColumn(name = "child_id", nullable = false)
    private Child child;

    @ManyToOne(fetch = LAZY)
    @JoinColumn(name = "parent_quest_id", nullable = false)
    private ParentQuest parentQuest;

    @Column(name = "title", nullable = false)
    private String title;

    @Column(name = "content")
    private String content;

    @Enumerated(EnumType.STRING)
    @Column(name = "category", nullable = false)
    private QuestCategory category;

    @Column(name = "reward", nullable = false)
    private Long reward;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false)
    private QuestStatus status;

    @Column(name = "review")
    private Integer review;

    @Column(name = "complete_time")
    private LocalDateTime completeTime;

    @Builder(access = PRIVATE)
    private ChildQuest(
            Child child,
            ParentQuest parentQuest,
            String title,
            String content,
            QuestCategory category,
            Long reward,
            QuestStatus status,
            Integer review,
            LocalDateTime completeTime
    ) {
        this.child = child;
        this.parentQuest = parentQuest;
        this.title = title;
        this.content = content;
        this.category = category;
        this.reward = reward;
        this.status = status;
        this.review = review;
        this.completeTime = completeTime;
    }

    public static ChildQuest create(Child child, ParentQuest parentQuest) {
        return ChildQuest.builder()
                .child(child)
                .parentQuest(parentQuest)
                .title(parentQuest.getName())
                .content(parentQuest.getContent())
                .category(parentQuest.getCategory())
                .reward(parentQuest.getReward())
                .status(UNACTIVE)
                .build();
    }

    public void activate() {
        this.status = ACTIVE;
    }

    public void deactivate() {
        this.status = UNACTIVE;
    }

    public void requestReview() {
        this.status = REQUEST;
        this.completeTime = LocalDateTime.now();
    }

    public void completeReview(Integer review) {
        validateReview(review);
        this.review = review;
        this.status = COMPLETE;
    }

    private void validateReview(Integer review) {
        if (review == null || review < 1 || review > 5) {
            throw new IllegalArgumentException("리뷰 점수는 1 이상 5 이하여야 합니다.");
        }
    }
}