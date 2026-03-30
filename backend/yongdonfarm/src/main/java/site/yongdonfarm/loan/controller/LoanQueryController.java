package site.yongdonfarm.loan.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.loan.dto.response.ParentChildLoanResponse;
import site.yongdonfarm.loan.service.LoanQueryService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
public class LoanQueryController {

    private final LoanQueryService loanQueryService;

    @GetMapping("/parents/children/{childId}/loans")
    public ResponseBody<ParentChildLoanResponse> getChildLoans(
            @AuthenticationPrincipal AuthenticatedUser authenticatedUser,
            @PathVariable Long childId
    ) {
        ParentChildLoanResponse response =
                loanQueryService.getChildLoans(authenticatedUser, childId);

        return ResponseBody.success(response);
    }
}
