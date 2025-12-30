package com.example.manga_reader.service;

import org.springframework.web.multipart.MultipartFile;

public interface UploadGateway {

    String uploadPdf(MultipartFile file, String title);

    String uploadImage(MultipartFile image, String title);


    void publishUploadEvent(
            String title,
            String genre,
            String type,
            String pdfUrl,
            String imageUrl
    );
}
