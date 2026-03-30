package site.yongdonfarm.credit.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.credit.dto.response.CreditHistoryListResponse;
import site.yongdonfarm.credit.service.CreditService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
public class CreditController {
    private final CreditService creditService;

    @GetMapping("/credit")
    public ResponseBody<CreditHistoryListResponse> getCreditHistories(
            @AuthenticationPrincipal AuthenticatedUser user,
            @RequestParam(required = false) String cursorCreatedAt,
            @RequestParam(required = false) Long cursorId,
            @RequestParam(defaultValue = "30") int size
    ){
        CreditHistoryListResponse response = creditService.getCreditHistories(user.userId(), cursorCreatedAt, cursorId, size);
        return ResponseBody.success(response);
    }

    @GetMapping("/parents/children/{childId}/credit")
    public ResponseBody<CreditHistoryListResponse> getChildCreditHistories(
            @AuthenticationPrincipal AuthenticatedUser user,
            @PathVariable Long childId,
            @RequestParam(required = false) String cursorCreatedAt,
            @RequestParam(required = false) Long cursorId,
            @RequestParam(defaultValue = "30") int size
    ){
        CreditHistoryListResponse response = creditService.getChildCreditHistories(user.userId(), childId, cursorCreatedAt, cursorId, size);
        return ResponseBody.success(response);
    }
}
