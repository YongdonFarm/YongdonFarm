package site.yongdonfarm.quest.dto.response;

import io.swagger.v3.oas.annotations.media.Schema;
import site.yongdonfarm.quest.entity.ParentQuest;

public record ParentQuestDetailResponse(
        String title,
        String category,
        String content,
        Long reward
) {
    public static ParentQuestDetailResponse from(ParentQuest parentQuest) {
        return new ParentQuestDetailResponse(
                parentQuest.getName(),
                parentQuest.getCategory(),
                parentQuest.getContent(),
                parentQuest.getReward()
        );
    }
}
