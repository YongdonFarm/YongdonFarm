package site.yongdonfarm.s3.storage;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import site.yongdonfarm.s3.config.AwsProps;

import java.util.UUID;

@Component
@RequiredArgsConstructor
public class S3KeyFactory {

    private final AwsProps awsProps;

    public String postImageKey(UUID bucketRootKey, String fileExtension) {
        String prefix = awsProps.prefix();
        String extension = normalizeExtension(fileExtension);

        return prefix + "/" + bucketRootKey + "/" + UUID.randomUUID() + "." + extension;
    }

    private String normalizeExtension(String fileExtension) {
        return fileExtension.startsWith(".")
                ? fileExtension.substring(1)
                : fileExtension;
    }
}
