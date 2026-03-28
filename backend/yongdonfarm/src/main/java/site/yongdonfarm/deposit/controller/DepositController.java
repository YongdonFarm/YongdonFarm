package site.yongdonfarm.deposit.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.deposit.dto.request.CreateDepositRequest;
import site.yongdonfarm.deposit.dto.request.TerminateDepositRequest;
import site.yongdonfarm.deposit.dto.response.*;
import site.yongdonfarm.deposit.service.DepositService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
@RequestMapping("/deposits")
public class DepositController {
    private final DepositService depositService;

    @GetMapping("/{depositId}/transactions/search")
    public ResponseBody<SearchDepositTransactionResponse> searchDepositTransactions(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long depositId
    ) {
        SearchDepositTransactionResponse response =
                depositService.searchDepositTransactions(user.userId(), depositId);
        return ResponseBody.success(response);
    }

    @PostMapping("/terminate")
    public ResponseBody<Void> terminateDeposit(
            @AuthenticationPrincipal AuthenticatedUser user,
            @Valid @RequestBody TerminateDepositRequest request
    ) {
        depositService.terminateDeposit(user.userId(), request);
        return ResponseBody.success(null);
    }

    @PostMapping
    public ResponseBody<Void> createDeposit(
            @AuthenticationPrincipal AuthenticatedUser user,
            @Valid @RequestBody CreateDepositRequest request
    ) {
        depositService.createDeposit(user.userId(), request);
        return ResponseBody.success(null);
    }

    @GetMapping("/terms/{depositId}")
    public ResponseBody<DepositTermsResponse> getDepositTerms(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long depositId
            ){
        DepositTermsResponse response = depositService.getDepositTerms(user.userId(), depositId);
        return ResponseBody.success(response);
    }

    @GetMapping
    public ResponseBody<DepositProductListResponse> getDeposits(
            @RequestParam(required = false) String cursor,
            @RequestParam(defaultValue = "4") int size,
            @AuthenticationPrincipal AuthenticatedUser user
    ) {
        DepositProductListResponse response = depositService.getDeposits(user.userId(), cursor, size);
        return ResponseBody.success(response);
    }

    @GetMapping("/products/{productId}")
    public ResponseBody<DepositProductDetailResponse> getDepositProductDetail(
            @PathVariable Long productId
    ) {
        DepositProductDetailResponse response = depositService.getDepositProductDetail(productId);
        return ResponseBody.success(response);
    }

    @GetMapping("/products/{productId}/terms")
    public ResponseBody<DepositProductTermsResponse> getDepositProductTerms(
            @PathVariable Long productId
    ) {
        DepositProductTermsResponse response = depositService.getDepositProductTerms(productId);
        return ResponseBody.success(response);
    }
}
