package site.yongdonfarm.quest.entity;

import jakarta.persistence.*;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import site.yongdonfarm.common.entity.BaseEntity;

import static jakarta.persistence.GenerationType.*;
import static lombok.AccessLevel.*;

@Entity
@Getter
@Table(name = "parent_quest")
@NoArgsConstructor(access = PROTECTED)
public class ParentQuest extends BaseEntity {

    @Id
    @GeneratedValue(strategy = IDENTITY)
    @Column(name = "parent_quest_id")
    private Long id;

    @Column(name = "parent_id", nullable = false)
    private Long parentId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "quest_id")
    private Quest quest;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "content")
    private String content;

    @Enumerated(EnumType.STRING)
    @Column(name = "category", nullable = false)
    private QuestCategory category;

    @Column(name = "reward", nullable = false)
    private Long reward;

    @Builder(access = PRIVATE)
    private ParentQuest(
            Long parentId,
            Quest quest,
            String name,
            String content,
            QuestCategory category,
            Long reward
    ) {
        this.parentId = parentId;
        this.quest = quest;
        this.name = name;
        this.content = content;
        this.category = category;
        this.reward = reward;
    }

    public static ParentQuest fromTemplate(Long parentId, Quest quest, String content) {
        return ParentQuest.builder()
                .parentId(parentId)
                .quest(quest)
                .name(quest.getName())
                .content(content)
                .category(quest.getCategory())
                .reward(quest.getReward())
                .build();
    }

    public static ParentQuest createCustom(
            Long parentId,
            String name,
            String content,
            QuestCategory category,
            Long reward
    ) {
        return ParentQuest.builder()
                .parentId(parentId)
                .name(name)
                .content(content)
                .category(category)
                .reward(reward)
                .build();
    }

    public void update(String name, String content, QuestCategory category, Long reward) {
        this.name = name;
        this.content = content;
        this.category = category;
        this.reward = reward;
    }
}