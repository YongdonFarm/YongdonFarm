package site.yongdonfarm.s3.controller;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import site.yongdonfarm.common.response.ResponseBody;
import site.yongdonfarm.s3.dto.request.ImagePresignedUrlRequest;
import site.yongdonfarm.s3.dto.response.ImagePresignedUrlResponse;
import site.yongdonfarm.s3.service.ImageService;
import site.yongdonfarm.security.oauth2.AuthenticatedUser;

@RestController
@RequiredArgsConstructor
public class ImageController {

    private final ImageService imageService;

    @PostMapping("/images/presigned-url")
    public ResponseBody<ImagePresignedUrlResponse> createPresignedUrl(
            @AuthenticationPrincipal AuthenticatedUser authenticatedUser,
            @Valid @RequestBody ImagePresignedUrlRequest request
    ) {
        return ResponseBody.success(
                imageService.createPresignedUrl(authenticatedUser.userId(), request)
        );
    }
}
