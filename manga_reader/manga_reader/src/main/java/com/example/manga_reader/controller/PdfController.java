package com.example.manga_reader.controller;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import software.amazon.awssdk.core.sync.ResponseTransformer;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.GetObjectRequest;

@RestController
@RequestMapping("/api/pdf")
public class PdfController {

    private final S3Client s3;

    @Value("${aws.s3.bucket}")
    private String bucket;

    @Value("${aws.s3.baseFolder}")
    private String baseFolder; 

    public PdfController(S3Client s3) {
        this.s3 = s3;
    }


    @GetMapping("/view")
    public ResponseEntity<byte[]> view(@RequestParam String key) {

        String s3Key = baseFolder + key;

        byte[] data = s3.getObject(
                GetObjectRequest.builder()
                        .bucket(bucket)
                        .key(s3Key)
                        .build(),
                ResponseTransformer.toBytes()
        ).asByteArray();

        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline")
                .body(data);
    }


    @GetMapping("/download")
    public ResponseEntity<byte[]> download(@RequestParam String key) {

        String s3Key = baseFolder + key;

        byte[] data = s3.getObject(
                GetObjectRequest.builder()
                        .bucket(bucket)
                        .key(s3Key)
                        .build(),
                ResponseTransformer.toBytes()
        ).asByteArray();

        String filename = key.substring(key.lastIndexOf("/") + 1);

        return ResponseEntity.ok()
                .contentType(MediaType.APPLICATION_PDF)
                .header(
                        HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"" + filename + "\""
                )
                .body(data);
    }
}
