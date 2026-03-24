package site.yongdonfarm.common.config;

import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import site.yongdonfarm.s3.config.AwsProps;
import site.yongdonfarm.s3.config.CdnProps;
import site.yongdonfarm.s3.config.ImageProps;
import software.amazon.awssdk.auth.credentials.DefaultCredentialsProvider;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.presigner.S3Presigner;

@Configuration
@EnableConfigurationProperties({AwsProps.class, CdnProps.class, ImageProps.class})
public class S3Config {
    @Bean
    public S3Client s3Client(AwsProps awsProps) {
        return S3Client.builder()
                .region(Region.of(awsProps.region()))
                .credentialsProvider(DefaultCredentialsProvider.create())
                .build();
    }

    @Bean
    public S3Presigner s3Presigner(AwsProps awsProps) {
        return S3Presigner.builder()
                .region(Region.of(awsProps.region()))
                .credentialsProvider(DefaultCredentialsProvider.create())
                .build();
    }
}
