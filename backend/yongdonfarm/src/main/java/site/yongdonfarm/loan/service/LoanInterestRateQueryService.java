package site.yongdonfarm.loan.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.loan.dto.response.LoanInterestRateResponse;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;
import site.yongdonfarm.user.entity.Child;
import site.yongdonfarm.user.entity.Role;
import site.yongdonfarm.user.repository.ChildRepository;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class LoanInterestRateQueryService {

    private final ChildRepository childRepository;

    public LoanInterestRateResponse getLoanInterestRate(AuthenticatedUser authenticatedUser) {
        validateChildRole(authenticatedUser);

        Child child = childRepository.findById(authenticatedUser.userId())
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_NOT_FOUND));

        return new LoanInterestRateResponse(child.getLoanRate());
    }

    private void validateChildRole(AuthenticatedUser authenticatedUser) {
        if (authenticatedUser.role() != Role.ROLE_CHILD) {
            throw new GlobalException(ErrorCode.ACCESS_DENIED);
        }
    }
}
