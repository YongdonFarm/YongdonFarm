package site.yongdonfarm.quest.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import site.yongdonfarm.quest.entity.ParentQuest;

public interface ParentQuestRepository extends JpaRepository<ParentQuest, Long> {
}
