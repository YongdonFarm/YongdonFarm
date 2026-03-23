package site.yongdonfarm.deposit.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.deposit.dto.response.DepositTermsResponse;
import site.yongdonfarm.deposit.service.DepositService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
@RequestMapping("/deposit")
public class DepositController {
    private final DepositService depositService;

    @GetMapping("/terms/{depositId}")
    public ResponseBody<DepositTermsResponse> getDepositTerms(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long depositId
            ){
        DepositTermsResponse response = depositService.getDepositTerms(user.userId(), depositId);
        return ResponseBody.success(response);
    }
}
