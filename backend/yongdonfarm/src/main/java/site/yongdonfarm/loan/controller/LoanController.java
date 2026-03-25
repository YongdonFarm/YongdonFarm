package site.yongdonfarm.loan.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.loan.dto.request.CreateLoanRequest;
import site.yongdonfarm.loan.dto.response.CreateLoanResponse;
import site.yongdonfarm.loan.service.LoanService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
public class LoanController {
    private final LoanService loanService;

    @PostMapping("/loans")
    @ResponseStatus(HttpStatus.CREATED)
    public ResponseBody<CreateLoanResponse> createLoan(
            @AuthenticationPrincipal AuthenticatedUser authenticatedUser,
            @Valid @RequestBody CreateLoanRequest request
    ) {
        CreateLoanResponse response = loanService.createLoan(authenticatedUser, request);
        return ResponseBody.success(response);
    }
}
