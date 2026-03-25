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

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "content")
    private String content;

    @Column(name = "category", nullable = false)
    private String category;

    @Column(name = "reward", nullable = false)
    private Long reward;

    @Builder(access = PRIVATE)
    private ParentQuest(Long parentId, String name, String content, String category, Long reward) {
        this.parentId = parentId;
        this.name = name;
        this.content = content;
        this.category = category;
        this.reward = reward;
    }

    public static ParentQuest createParentQuest(Long parentId, String name, String content, String category, Long reward) {
        return ParentQuest.builder()
                .parentId(parentId)
                .name(name)
                .content(content)
                .category(category)
                .reward(reward)
                .build();
    }

    public void update(String name, String content, String category, Long reward) {
        if (name != null) {
            this.name = name;
        }
        if (content != null) {
            this.content = content;
        }
        if (category != null) {
            this.category = category;
        }
        if (reward != null) {
            this.reward = reward;
        }
    }
}