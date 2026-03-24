package site.yongdonfarm.user.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.user.dto.request.ChildAllowanceResponse;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.repository.ChildRepository;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ParentMoneyService {

    private final ChildRepository childRepository;

    public ChildAllowanceResponse inquireAllowance(Long parentId, Long childId) {
        Child child = childRepository.findByIdAndParentId(childId, parentId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_NOT_FOUND));

        if (!child.isAllowanceSet()) {
            throw new GlobalException(ErrorCode.ALLOWANCE_NOT_SET);
        }

        return new ChildAllowanceResponse(
                child.getAmount(),
                child.getPaymentDay()
        );
    }
}
