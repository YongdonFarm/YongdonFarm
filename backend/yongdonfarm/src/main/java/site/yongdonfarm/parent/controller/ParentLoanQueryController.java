package site.yongdonfarm.parent.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;
import site.yongdonfarm.parent.dto.request.UpdateLoanRateRequest;
import site.yongdonfarm.parent.dto.response.LoanRateResponse;
import site.yongdonfarm.parent.service.ParentLoanCommandService;

@RestController
@RequiredArgsConstructor
public class ParentLoanQueryController {

    private final ParentLoanCommandService parentLoanCommandService;

    @PatchMapping("/parents/children/{childId}/loans/rate")
    public ResponseBody<Void> updateLoanRate(
            @AuthenticationPrincipal AuthenticatedUser authenticatedUser,
            @PathVariable Long childId,
            @Valid @RequestBody UpdateLoanRateRequest request
    ) {
        parentLoanCommandService.updateLoanRate(authenticatedUser, childId, request);
        return ResponseBody.success(null);
    }

    @GetMapping("/parents/children/{childId}/loans/rate")
    public ResponseBody<LoanRateResponse> getLoanRate(
            @AuthenticationPrincipal AuthenticatedUser authenticatedUser,
            @PathVariable Long childId
    ) {
        LoanRateResponse response = parentLoanCommandService.getLoanRate(authenticatedUser, childId);
        return ResponseBody.success(response);
    }
}
