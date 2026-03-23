package site.yongdonfarm.demand_deposit.controller;


import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.demand_deposit.dto.request.TransferRequest;
import site.yongdonfarm.demand_deposit.service.TransferService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
public class TransferController {

    private final TransferService transferService;

    @PostMapping("/transfers")
    public ResponseBody<Void> transfer(
            @AuthenticationPrincipal AuthenticatedUser auth,
            @Valid @RequestBody TransferRequest request
    ) {
        transferService.transfer(auth.userKey(), request);
        return ResponseBody.success(null);
    }
}
