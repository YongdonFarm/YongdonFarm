package site.yongdonfarm.user.reader;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.repository.ChildRepository;

@Component
@RequiredArgsConstructor
public class ChildReader {
    private final ChildRepository childRepository;

    public Child read(Long userId) {
        return childRepository.findById(userId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_NOT_FOUND));
    }
}
