package site.yongdonfarm.parent.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;
import site.yongdonfarm.parent.dto.request.AllowanceSearchRequest;
import site.yongdonfarm.parent.dto.response.AllowanceSearchResponse;
import site.yongdonfarm.parent.service.ParentAllowanceHistoryService;

@RestController
@RequiredArgsConstructor
public class ParentAllowanceHistoryController {

    private final ParentAllowanceHistoryService parentAllowanceHistoryService;

    @PostMapping("/parents/children/{childId}/money/search")
    public ResponseBody<AllowanceSearchResponse> searchAllowanceHistory(
            @AuthenticationPrincipal AuthenticatedUser authenticatedUser,
            @PathVariable Long childId,
            @Valid @RequestBody AllowanceSearchRequest request
    ) {
        AllowanceSearchResponse response = parentAllowanceHistoryService.search(
                authenticatedUser.userId(),
                childId,
                request
        );

        return ResponseBody.success(response);
    }
}
