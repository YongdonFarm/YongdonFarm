package site.yongdonfarm.loan.reader;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.loan.entity.ChildLoan;
import site.yongdonfarm.loan.repository.ChildLoanRepository;

@Component
@RequiredArgsConstructor
public class ChildLoanDetailReader {
    private final ChildLoanRepository childLoanRepository;

    public ChildLoan read(Long childLoanId) {
        return childLoanRepository.findById(childLoanId)
                .orElseThrow(() -> new GlobalException(ErrorCode.CHILD_LOAN_NOT_FOUND));
    }
}
