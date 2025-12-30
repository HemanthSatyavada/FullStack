package com.example.manga_reader.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;
import software.amazon.awssdk.core.sync.RequestBody;

import java.nio.file.Path;
import java.util.UUID;

@Service
public class S3FileUploadService {

    private final S3Client s3Client;

    @Value("${aws.s3.bucket}")
    private String bucket;

    @Value("${aws.s3.baseFolder}")
    private String baseFolder;

    public S3FileUploadService(S3Client s3Client) {
        this.s3Client = s3Client;
    }


    public String upload(Path filePath, String subFolder) {

        String fileName =
                UUID.randomUUID() + "-" + filePath.getFileName();


        String relativeKey = subFolder + "/" + fileName;

        String s3Key = baseFolder + relativeKey;

        s3Client.putObject(
                PutObjectRequest.builder()
                        .bucket(bucket)
                        .key(s3Key)
                        .contentType(detect(filePath))
                        .build(),
                RequestBody.fromFile(filePath)
        );

        return relativeKey;
    }

    private String detect(Path p) {
        String f = p.toString().toLowerCase();
        if (f.endsWith(".pdf")) return "application/pdf";
        if (f.endsWith(".png")) return "image/png";
        if (f.endsWith(".jpg") || f.endsWith(".jpeg")) return "image/jpeg";
        return "application/octet-stream";
    }
}
