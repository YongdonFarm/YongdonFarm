package site.yongdonfarm.parent.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;
import site.yongdonfarm.parent.dto.request.ChildAllowanceResponse;
import site.yongdonfarm.parent.dto.request.SetChildAllowanceRequest;
import site.yongdonfarm.parent.service.ParentMoneyService;

@RestController
@RequiredArgsConstructor
public class ParentMoneyController {

    private final ParentMoneyService parentMoneyService;

    @GetMapping("/parents/children/{childId}/money")
    public ResponseBody<ChildAllowanceResponse> inquireAllowance(
            @AuthenticationPrincipal AuthenticatedUser authenticatedUser,
            @PathVariable Long childId
    ) {
        ChildAllowanceResponse response = parentMoneyService.inquireAllowance(
                authenticatedUser.userId(),
                childId
        );

        return ResponseBody.success(response);
    }

    @PostMapping("/parents/children/{childId}/money")
    public ResponseBody<Void> setAllowance(
            @AuthenticationPrincipal AuthenticatedUser authenticatedUser,
            @PathVariable Long childId,
            @Valid @RequestBody SetChildAllowanceRequest request
    ) {
        parentMoneyService.setAllowance(
                authenticatedUser.userId(),
                childId,
                request
        );

        return ResponseBody.success(null);
    }
}
