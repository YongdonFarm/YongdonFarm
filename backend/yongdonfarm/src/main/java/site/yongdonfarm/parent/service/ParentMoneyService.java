package site.yongdonfarm.parent.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.parent.dto.request.ChildAllowanceResponse;
import site.yongdonfarm.parent.dto.request.SetChildAllowanceRequest;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.repository.ChildRepository;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ParentMoneyService {

    private final ChildRepository childRepository;

    public ChildAllowanceResponse inquireAllowance(Long parentId, Long childId) {
        Child child = childRepository.findByIdAndParent_Id(childId, parentId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_NOT_FOUND));

        if (!child.isAllowanceSet()) {
            throw new GlobalException(ErrorCode.ALLOWANCE_NOT_SET);
        }

        return new ChildAllowanceResponse(
                child.getAmount(),
                child.getPaymentDay()
        );
    }

    @Transactional
    public void setAllowance(Long parentId, Long childId, SetChildAllowanceRequest request) {
        Child child = childRepository.findByIdAndParent_Id(childId, parentId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_NOT_FOUND));

        validatePaymentDay(request.paymentDay());

        child.setAllowance(request.amount(), request.paymentDay());
    }

    private void validatePaymentDay(Integer paymentDay) {
        if (paymentDay < 1 || paymentDay > 28) {
            throw new GlobalException(ErrorCode.INVALID_PAYMENT_DAY);
        }
    }
}
