package site.yongdonfarm.user.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RestController;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;
import site.yongdonfarm.user.dto.request.ChildAllowanceResponse;
import site.yongdonfarm.user.service.ParentMoneyService;

@RestController
@RequiredArgsConstructor
public class ParentMoneyController {

    private final ParentMoneyService parentMoneyService;

    @GetMapping("/parent/children/{childId}/money")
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
}
