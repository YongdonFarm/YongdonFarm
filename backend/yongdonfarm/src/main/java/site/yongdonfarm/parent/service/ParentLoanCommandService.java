package site.yongdonfarm.parent.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;
import site.yongdonfarm.parent.dto.request.UpdateLoanRateRequest;
import site.yongdonfarm.parent.dto.response.LoanRateResponse;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.repository.ChildRepository;

@Service
@RequiredArgsConstructor
@Transactional
public class ParentLoanCommandService {

    private final ChildRepository childRepository;

    public void updateLoanRate(
            AuthenticatedUser authenticatedUser,
            Long childId,
            UpdateLoanRateRequest request
    ) {
        Child child = childRepository.findByIdAndParent_Id(childId, authenticatedUser.userId())
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_NOT_FOUND));

        child.updateLoanRate(request.loanRate());
    }

    public LoanRateResponse getLoanRate(
            AuthenticatedUser authenticatedUser,
            Long childId
    ) {
        Child child = childRepository.findByIdAndParent_Id(childId, authenticatedUser.userId())
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_NOT_FOUND));

        return new LoanRateResponse(child.getLoanRate());
    }
}
