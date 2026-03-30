package site.yongdonfarm.loan.reader;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import site.yongdonfarm.loan.repository.ChildLoanRepository;

@Component
@RequiredArgsConstructor
public class ChildLoanReader {

    private final ChildLoanRepository childLoanRepository;

    public Long getTotalRemainingAmount(Long childId) {
        return childLoanRepository.sumRemainingAmountByChildId(childId);
    }
}
