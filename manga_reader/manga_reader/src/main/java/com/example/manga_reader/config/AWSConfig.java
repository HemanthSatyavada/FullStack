package com.example.manga_reader.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import software.amazon.awssdk.auth.credentials.AwsCredentialsProvider;
import software.amazon.awssdk.auth.credentials.DefaultCredentialsProvider;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.sqs.SqsClient;
import software.amazon.awssdk.services.sns.SnsClient;

@Configuration
public class AWSConfig {

    @Bean
    public AwsCredentialsProvider awsCredentialsProvider() {
        // ✅ One provider reused everywhere
        return DefaultCredentialsProvider.create();
    }

    @Bean
    public S3Client s3Client(AwsCredentialsProvider provider) {
        return S3Client.builder()
                .region(Region.AP_SOUTH_1) // or inject via @Value if you want dynamic
                .credentialsProvider(provider)
                .build();
    }

    @Bean
    public SqsClient sqsClient(AwsCredentialsProvider provider) {
        return SqsClient.builder()
                .region(Region.AP_SOUTH_1)
                .credentialsProvider(provider)
                .build();
    }

    @Bean
    public SnsClient snsClient(AwsCredentialsProvider provider) {
        return SnsClient.builder()
                .region(Region.AP_SOUTH_1)
                .credentialsProvider(provider)
                .build();
    }
}
