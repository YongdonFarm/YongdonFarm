package site.yongdonfarm.loan.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.loan.dto.request.ApproveChildLoanRequest;
import site.yongdonfarm.loan.service.LoanApproveService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
public class LoanApproveController {

    private final LoanApproveService loanApproveService;

    @PostMapping("/parents/children/{childId}/loans/approve")
    public ResponseBody<Void> approveLoan(
            @AuthenticationPrincipal AuthenticatedUser authenticatedUser,
            @PathVariable Long childId,
            @Valid @RequestBody ApproveChildLoanRequest request
    ) {
        loanApproveService.approveLoan(authenticatedUser, childId, request);
        return ResponseBody.success(null);
    }
}
