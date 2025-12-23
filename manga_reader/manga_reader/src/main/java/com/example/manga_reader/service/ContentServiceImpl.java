package com.example.manga_reader.service;


import com.example.manga_reader.model.ContentRequest;
import com.example.manga_reader.model.ContentResponse;
import com.example.manga_reader.entity.Content;
import com.example.manga_reader.entity.User;
import com.example.manga_reader.repository.ContentRepository;
import com.example.manga_reader.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Service
public class ContentServiceImpl implements ContentService {
    private final ContentRepository contentRepo;
    private final UserRepository userRepo;
    private final UploadGateway uploadGateway;

    public ContentServiceImpl(ContentRepository contentRepo, UserRepository userRepo, UploadGateway uploadGateway) {
        this.contentRepo = contentRepo;
        this.userRepo = userRepo;
        this.uploadGateway = uploadGateway;
    }

    @Override
    @Transactional
    public ContentResponse upload(MultipartFile file, String title, String genre, String type, Long uploaderUserId) {
        // Upload file to S3
        String s3Url = uploadGateway.uploadToS3(file, title);

        // Publish SNS/SQS event
        uploadGateway.publishUploadEvent(title, genre, type, s3Url);

        // Find uploader
        User uploader = userRepo.findById(uploaderUserId)
                .orElseThrow(() -> new IllegalArgumentException("Uploader not found"));

        // Map to entity
        Content entity = mapDtoToEntity(title, genre, type, s3Url, uploader);

        // Save to DB
        entity = contentRepo.save(entity);

        // Map to response
        return mapEntityToResponse(entity);
    }


    @Override
    public List<ContentResponse> listAll() {
        return contentRepo.findAll().stream().map(this::mapEntityToResponse).toList();
    }

    @Override
    public ContentResponse getById(Long id) {
        Content c = contentRepo.findById(id).orElseThrow(() -> new IllegalArgumentException("Content not found"));
        return mapEntityToResponse(c);
    }

    // Private mappers
    private Content mapDtoToEntity(String title, String genre, String type, String s3Url, User uploader) {
        Content c = new Content();
        c.setTitle(title);
        c.setGenre(genre);
        c.setType(type);
        c.setPdfUrl(s3Url);
        c.setUploader(uploader);
        return c;
    }


    private ContentResponse mapEntityToResponse(Content c) {
        ContentResponse r = new ContentResponse();
        r.setId(c.getId());
        r.setTitle(c.getTitle());
        r.setGenre(c.getGenre());
        r.setType(c.getType());
        r.setPdfUrl(c.getPdfUrl());
        r.setCreatedAt(c.getCreatedAt());
        r.setUploaderId(c.getUploader() != null ? c.getUploader().getId() : null);
        return r;
    }
}
