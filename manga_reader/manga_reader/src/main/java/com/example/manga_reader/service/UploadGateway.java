package com.example.manga_reader.service;


import org.springframework.web.multipart.MultipartFile;

public interface UploadGateway {
    String uploadToS3(MultipartFile file, String title);
    void publishUploadEvent(String title, String genre, String type, String s3Url);
}

