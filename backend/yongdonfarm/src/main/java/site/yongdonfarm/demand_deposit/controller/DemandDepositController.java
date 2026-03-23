package site.yongdonfarm.demand_deposit.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.demand_deposit.dto.request.DemandDepositBalanceRequest;
import site.yongdonfarm.demand_deposit.dto.response.DemandDepositBalanceResponse;
import site.yongdonfarm.demand_deposit.service.DemandDepositService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
public class DemandDepositController {

    private final DemandDepositService demandDepositService;

    @PostMapping("/accounts/balance")
    public ResponseBody<DemandDepositBalanceResponse> inquireBalance(
            @AuthenticationPrincipal AuthenticatedUser auth,
            @Valid @RequestBody DemandDepositBalanceRequest request
    ) {
        return ResponseBody.success(
                demandDepositService.inquireBalance(auth.userId(), request)
        );
    }
}
