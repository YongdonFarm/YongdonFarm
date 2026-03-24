package site.yongdonfarm.s3.service;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import site.yongdonfarm.common.exception.ErrorCode;
import site.yongdonfarm.common.exception.GlobalException;
import site.yongdonfarm.s3.config.AwsProps;
import site.yongdonfarm.s3.config.ImageProps;
import site.yongdonfarm.s3.dto.request.ImagePresignedUrlRequest;
import site.yongdonfarm.s3.dto.response.ImagePresignedUrlResponse;
import site.yongdonfarm.s3.storage.CdnUrlBuilder;
import site.yongdonfarm.s3.storage.S3KeyFactory;
import site.yongdonfarm.s3.storage.S3Storage;

import java.nio.charset.StandardCharsets;
import java.util.Set;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ImageService {

    private static final Set<String> ALLOWED_CONTENT_TYPES = Set.of(
            "image/png",
            "image/jpeg",
            "image/jpg",
            "image/webp"
    );

    private final AwsProps awsProps;
    private final ImageProps imageProps;
    private final S3Storage storage;
    private final S3KeyFactory s3KeyFactory;
    private final CdnUrlBuilder cdnUrlBuilder;

    public ImagePresignedUrlResponse createPresignedUrl(Long userId, ImagePresignedUrlRequest request) {
        validate(request);

        String key = s3KeyFactory.postImageKey(createBucketRootKey(userId), request.extension());

        String uploadUrl = storage.presignPut(
                awsProps.bucket(),
                key,
                request.contentType(),
                imageProps.presignedPutTtl()
        );

        return new ImagePresignedUrlResponse(
                uploadUrl,
                key,
                cdnUrlBuilder.toPublishUrl(key)
        );
    }

    private void validate(ImagePresignedUrlRequest request) {
        if (request.fileSize() > imageProps.maxFileSize()) {
            throw new GlobalException(ErrorCode.IMAGE_FILE_SIZE_EXCEEDED);
        }

        if (!ALLOWED_CONTENT_TYPES.contains(request.contentType())) {
            throw new GlobalException(ErrorCode.IMAGE_INVALID_CONTENT_TYPE);
        }
    }

    private UUID createBucketRootKey(Long userId) {
        return UUID.nameUUIDFromBytes(String.valueOf(userId).getBytes(StandardCharsets.UTF_8));
    }
}
