package site.yongdonfarm.saving.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.saving.dto.request.CreateSavingRequest;
import site.yongdonfarm.saving.dto.request.TerminateSavingRequest;
import site.yongdonfarm.saving.dto.response.SavingProductDetailResponse;
import site.yongdonfarm.saving.dto.response.SavingProductListResponse;
import site.yongdonfarm.saving.dto.response.SavingProductTermsResponse;
import site.yongdonfarm.saving.dto.response.SavingTermsResponse;
import site.yongdonfarm.saving.service.SavingsService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
@RequestMapping("/savings")
public class SavingsController {
    private final SavingsService savingsService;

    @PostMapping("/terminate")
    public ResponseBody<Void> terminateSaving(
            @AuthenticationPrincipal AuthenticatedUser user,
            @Valid @RequestBody TerminateSavingRequest request
    ) {
        savingsService.terminateSaving(user.userId(), request);
        return ResponseBody.success(null);
    }

    @PostMapping
    public ResponseBody<Void> createSaving(
            @AuthenticationPrincipal AuthenticatedUser user,
            @Valid @RequestBody CreateSavingRequest request
    ) {
        savingsService.createSaving(user.userId(), request);
        return ResponseBody.success(null);
    }

    @GetMapping("/terms/{savingId}")
    public ResponseBody<SavingTermsResponse> getSavingTerms(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long savingId
            ){
        SavingTermsResponse response = savingsService.getSavingTerms(user.userId(), savingId);
        return ResponseBody.success(response);
    }

    @GetMapping
    public ResponseBody<SavingProductListResponse> getSavings(
            @RequestParam(required = false) Long cursor,
            @RequestParam(defaultValue = "4") int size
    ) {
        SavingProductListResponse response = savingsService.getSavings(cursor, size);
        return ResponseBody.success(response);
    }

    @GetMapping("/products/{productId}")
    public ResponseBody<SavingProductDetailResponse> getSavingProductDetail(
            @PathVariable Long productId
    ) {
        SavingProductDetailResponse response = savingsService.getSavingProductDetail(productId);
        return ResponseBody.success(response);
    }

    @GetMapping("/products/{productId}/terms")
    public ResponseBody<SavingProductTermsResponse> getSavingProductTerms(
            @PathVariable Long productId
    ) {
        SavingProductTermsResponse response = savingsService.getSavingProductTerms(productId);
        return ResponseBody.success(response);
    }
}
