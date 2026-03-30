package site.yongdonfarm.demand_deposit.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.demand_deposit.dto.request.TransactionSearchRequest;
import site.yongdonfarm.demand_deposit.dto.response.TransactionSearchResponse;
import site.yongdonfarm.demand_deposit.service.DemandDepositTransactionSearchService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
public class DemandDepositTransactionController {

    private final DemandDepositTransactionSearchService demandDepositTransactionSearchService;

    @PostMapping("/demandeposit/transactions/search")
    public ResponseBody<TransactionSearchResponse> search(
            @AuthenticationPrincipal AuthenticatedUser user,
            @Valid @RequestBody TransactionSearchRequest request
    ) {
        return ResponseBody.success(
                demandDepositTransactionSearchService.search(user, request)
        );
    }
}
