package site.yongdonfarm.loan.entity;

import jakarta.persistence.*;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import site.yongdonfarm.common.entity.BaseEntity;

import static jakarta.persistence.GenerationType.*;
import static lombok.AccessLevel.*;

@Entity
@Getter
@Table(name = "child_loan_status_history")
@NoArgsConstructor(access = PROTECTED)
public class ChildLoanStatusHistory extends BaseEntity {

    @Id
    @GeneratedValue(strategy = IDENTITY)
    @Column(name = "child_loan_status_history_id")
    private Long id;

    @Column(name = "child_loan_id", nullable = false)
    private Long childLoanId;

    @Enumerated(EnumType.STRING)
    @Column(name = "curr_status", nullable = false)
    private LoanStatus currStatus;

    @Builder(access = PRIVATE)
    private ChildLoanStatusHistory(Long childLoanId, LoanStatus currStatus) {
        this.childLoanId = childLoanId;
        this.currStatus = currStatus;
    }

    public static ChildLoanStatusHistory createChildLoanStatusHistory(Long userLoanId, LoanStatus currStatus) {
        return ChildLoanStatusHistory.builder()
                .childLoanId(userLoanId)
                .currStatus(currStatus)
                .build();
    }
}
