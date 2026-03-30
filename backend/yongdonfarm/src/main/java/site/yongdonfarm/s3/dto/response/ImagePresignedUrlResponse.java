package site.yongdonfarm.s3.dto.response;

public record ImagePresignedUrlResponse(
        String uploadUrl,
        String s3Key,
        String publicUrl
) {
}
