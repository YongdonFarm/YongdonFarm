package site.yongdonfarm.quest.entity;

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
@Table(name = "child_quest_image")
@NoArgsConstructor(access = PROTECTED)
public class ChildQuestImage extends BaseEntity {

    @Id
    @GeneratedValue(strategy = IDENTITY)
    @Column(name = "child_quest_image_id")
    private Long id;

    @ManyToOne(fetch = LAZY)
    @JoinColumn(name = "child_quest_id", nullable = false)
    private ChildQuest childQuest;

    @Column(name = "image_url", nullable = false)
    private String imageUrl;

    @Builder(access = PRIVATE)
    private ChildQuestImage(ChildQuest childQuest, String imageUrl) {
        this.childQuest = childQuest;
        this.imageUrl = imageUrl;
    }

    public static ChildQuestImage createChildQuestImage(ChildQuest childQuest, String imageUrl) {
        return ChildQuestImage.builder()
                .childQuest(childQuest)
                .imageUrl(imageUrl)
                .build();
    }
}