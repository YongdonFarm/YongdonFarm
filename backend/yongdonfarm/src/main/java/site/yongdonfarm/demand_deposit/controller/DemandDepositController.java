package site.yongdonfarm.demand_deposit.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.demand_deposit.dto.request.DemandDepositBalanceRequest;
import site.yongdonfarm.demand_deposit.dto.request.InquireAccountHolderNameRequest;
import site.yongdonfarm.demand_deposit.dto.response.DemandDepositBalanceResponse;
import site.yongdonfarm.demand_deposit.dto.response.InquireAccountHolderNameResponse;
import site.yongdonfarm.demand_deposit.service.DemandDepositService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
@RequestMapping("/accounts")
public class DemandDepositController {

    private final DemandDepositService demandDepositService;

    @PostMapping("/balance")
    public ResponseBody<DemandDepositBalanceResponse> inquireBalance(
            @AuthenticationPrincipal AuthenticatedUser user,
            @Valid @RequestBody DemandDepositBalanceRequest request
    ) {
        return ResponseBody.success(
                demandDepositService.inquireBalance(user.userId(), request)
        );
    }

    @PostMapping("/holder-name")
    public ResponseBody<InquireAccountHolderNameResponse> inquireAccountHolderName(
            @AuthenticationPrincipal AuthenticatedUser user,
            @Valid @RequestBody InquireAccountHolderNameRequest request
    ) {
        return ResponseBody.success(
                demandDepositService.inquireAccountHolderName(user.userKey(), request)
        );
    }
}
