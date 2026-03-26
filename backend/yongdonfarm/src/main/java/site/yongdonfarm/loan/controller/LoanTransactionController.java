package site.yongdonfarm.loan.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.loan.dto.request.LoanTransactionSearchRequest;
import site.yongdonfarm.loan.dto.response.LoanTransactionSearchResponse;
import site.yongdonfarm.loan.service.LoanTransactionQueryService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
public class LoanTransactionController {

    private final LoanTransactionQueryService loanTransactionQueryService;

    @PostMapping("/loans/{userLoanId}/transactions/search")
    public ResponseBody<LoanTransactionSearchResponse> searchLoanTransactions(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long userLoanId,
            @Valid @RequestBody LoanTransactionSearchRequest request
    ) {
        LoanTransactionSearchResponse response =
                loanTransactionQueryService.searchByChild(user, userLoanId, request);

        return ResponseBody.success(response);
    }

    @PostMapping("/parents/children/{childId}/loans/{userLoanId}/search")
    public ResponseBody<LoanTransactionSearchResponse> searchLoanTransactions(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long childId,
            @PathVariable Long userLoanId,
            @Valid @RequestBody LoanTransactionSearchRequest request
    ) {
        LoanTransactionSearchResponse response =
                loanTransactionQueryService.searchByParent(user, childId, userLoanId, request);

        return ResponseBody.success(response);
    }
}
