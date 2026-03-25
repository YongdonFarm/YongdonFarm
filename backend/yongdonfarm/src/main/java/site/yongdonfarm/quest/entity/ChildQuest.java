package site.yongdonfarm.quest.entity;

import jakarta.persistence.*;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import site.yongdonfarm.common.entity.BaseEntity;
import site.yongdonfarm.user.entity.User;

import java.time.LocalDateTime;

import static jakarta.persistence.FetchType.LAZY;
import static jakarta.persistence.GenerationType.IDENTITY;
import static lombok.AccessLevel.PRIVATE;
import static lombok.AccessLevel.PROTECTED;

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
    private User child;

    @Column(name = "quest_id", nullable = false)
    private Long questId;

    @Column(name = "title", nullable = false)
    private String title;

    @Column(name = "content")
    private String content;

    @Column(name = "category", nullable = false)
    private String category;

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
    private ChildQuest(User child, Long questId,
                       String title, String content, String category, Long reward,
                       QuestStatus status, Integer review,
                       LocalDateTime completeTime) {
        this.child = child;
        this.questId = questId;
        this.title = title;
        this.content = content;
        this.category = category;
        this.reward = reward;
        this.status = status;
        this.review = review;
        this.completeTime = completeTime;
    }

    public static ChildQuest createChildQuest(User child, Long questId,
                                    String title, String content, String category, Long reward) {
        return ChildQuest.builder()
                .child(child)
                .questId(questId)
                .title(title)
                .content(content)
                .category(category)
                .reward(reward)
                .status(QuestStatus.WAIT)
                .build();
    }

    public void completeReview(Integer review) {
        this.review = review;
        this.status = QuestStatus.COMPLETE;
    }
    public void updateStatus(QuestStatus status) {
        this.status = status;
    }
    public void requestReview() {
        this.status = QuestStatus.REQUEST;
    }
}