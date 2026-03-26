package site.yongdonfarm.loan.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.loan.dto.request.CreateLoanRequest;
import site.yongdonfarm.loan.dto.response.CreateLoanResponse;
import site.yongdonfarm.loan.dto.response.LoanDetailResponse;
import site.yongdonfarm.loan.dto.response.LoanInterestRateResponse;
import site.yongdonfarm.loan.service.LoanDetailQueryService;
import site.yongdonfarm.loan.service.LoanInterestRateQueryService;
import site.yongdonfarm.loan.service.LoanService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
public class LoanController {
    private final LoanService loanService;
    private final LoanInterestRateQueryService loanInterestRateQueryService;
    private final LoanDetailQueryService loanDetailQueryService;

    @PostMapping("/loans")
    @ResponseStatus(HttpStatus.CREATED)
    public ResponseBody<CreateLoanResponse> createLoan(
            @AuthenticationPrincipal AuthenticatedUser authenticatedUser,
            @Valid @RequestBody CreateLoanRequest request
    ) {
        CreateLoanResponse response = loanService.createLoan(authenticatedUser, request);
        return ResponseBody.success(response);
    }

    @GetMapping("/loans/interestrate")
    public ResponseBody<LoanInterestRateResponse> getLoanInterestRate(
            @AuthenticationPrincipal AuthenticatedUser authenticatedUser
    ) {
        LoanInterestRateResponse response =
                loanInterestRateQueryService.getLoanInterestRate(authenticatedUser);

        return ResponseBody.success(response);
    }

    @GetMapping("/loans/{userLoanId}")
    public ResponseBody<LoanDetailResponse> getLoanDetail(
            @AuthenticationPrincipal AuthenticatedUser authenticatedUser,
            @PathVariable Long userLoanId
    ) {
        LoanDetailResponse response = loanDetailQueryService.getLoanDetail(authenticatedUser, userLoanId);
        return ResponseBody.success(response);
    }
}
