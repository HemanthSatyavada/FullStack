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
    public ContentResponse upload(ContentRequest meta, MultipartFile file) {
        String s3Url = uploadGateway.uploadToS3(file, meta.getTitle());
        uploadGateway.publishUploadEvent(meta.getTitle(), meta.getGenre(), meta.getType(), s3Url);

        User uploader = userRepo.findById(meta.getUploaderUserId())
                .orElseThrow(() -> new IllegalArgumentException("Uploader not found"));

        Content entity = mapDtoToEntity(meta, s3Url, uploader);
        entity = contentRepo.save(entity);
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
    private Content mapDtoToEntity(ContentRequest meta, String s3Url, User uploader) {
        Content c = new Content();
        c.setTitle(meta.getTitle());
        c.setGenre(meta.getGenre());
        c.setType(meta.getType());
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
