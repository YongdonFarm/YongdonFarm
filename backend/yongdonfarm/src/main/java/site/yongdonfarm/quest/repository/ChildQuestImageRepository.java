package site.yongdonfarm.quest.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import site.yongdonfarm.quest.entity.ChildQuestImage;

import java.util.List;

public interface ChildQuestImageRepository extends JpaRepository<ChildQuestImage, Long> {
    List<ChildQuestImage> findAllByChildQuestIdOrderByIdAsc(Long childQuestId);
}