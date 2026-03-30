package site.yongdonfarm.loan.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.loan.dto.request.LoanRepaymentTransferRequest;
import site.yongdonfarm.loan.service.LoanRepaymentTransferService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
public class LoanTransferController {

    private final LoanRepaymentTransferService loanRepaymentTransferService;

    @PostMapping("/transfers/{userLoanId}/loans")
    public ResponseBody<Void> repayLoan(
            @AuthenticationPrincipal AuthenticatedUser authenticatedUser,
            @PathVariable Long userLoanId,
            @Valid @RequestBody LoanRepaymentTransferRequest request
    ) {
        loanRepaymentTransferService.repay(authenticatedUser, userLoanId, request);
        return ResponseBody.success(null);
    }
}
