package com.example.manga_reader.service;

import com.example.manga_reader.entity.Content;
import com.example.manga_reader.entity.User;
import com.example.manga_reader.model.ContentResponse;
import com.example.manga_reader.repository.ContentRepository;
import com.example.manga_reader.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@Service
@Transactional
public class ContentServiceImpl implements ContentService {

    private final ContentRepository repo;
    private final UserRepository userRepo;
    private final UploadGateway gateway;

    @Value("${aws.s3.bucket}")
    private String bucketName;

    @Value("${aws.region}")
    private String region;

    @Value("${aws.s3.baseFolder}")
    private String baseFolder;

    public ContentServiceImpl(
            ContentRepository repo,
            UserRepository userRepo,
            UploadGateway gateway
    ) {
        this.repo = repo;
        this.userRepo = userRepo;
        this.gateway = gateway;
    }

    @Override
    public ContentResponse upload(
            MultipartFile pdf,
            MultipartFile image,
            String title,
            String genre,
            String type,
            Long uploaderId
    ) {
        if (repo.existsByTitleIgnoreCase(title)) {
            throw new IllegalArgumentException("Title already exists");
        }

        String pdfKey = gateway.uploadPdf(pdf, title);
        String imageKey = gateway.uploadImage(image, title);

        User uploader = userRepo.findById(uploaderId)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));

        Content entity = toEntity(title, genre, type, pdfKey, imageKey, uploader);
        return toResponse(repo.save(entity));
    }

    @Override
    public List<ContentResponse> listAll() {
        return repo.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    public ContentResponse getById(Long id) {
        return repo.findById(id)
                .map(this::toResponse)
                .orElseThrow(() -> new IllegalArgumentException("Content not found"));
    }

    @Override
    public List<ContentResponse> getByType(String type) {
        return repo.findByType(type).stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    public List<ContentResponse> getByGenre(String genre) {
        return repo.findByGenre(genre).stream()
                .map(this::toResponse)
                .toList();
    }

    private Content toEntity(
            String title,
            String genre,
            String type,
            String pdfKey,
            String imageKey,
            User uploader
    ) {
        Content c = new Content();
        c.setTitle(title);
        c.setGenre(genre);
        c.setType(type);
        c.setPdfKey(pdfKey);
        c.setImageKey(imageKey);
        c.setUploader(uploader);
        return c;
    }

    private ContentResponse toResponse(Content c) {
        ContentResponse r = new ContentResponse();

        r.setId(c.getId());
        r.setTitle(c.getTitle());
        r.setGenre(c.getGenre());
        r.setType(c.getType());
        r.setPdfKey(c.getPdfKey());
        r.setImageKey(c.getImageKey());
        r.setCreatedAt(c.getCreatedAt());
        r.setUploaderId(c.getUploader().getId());

        if (c.getImageKey() != null) {
            String imageUrl =
                    "https://" + bucketName +
                            ".s3." + region +
                            ".amazonaws.com/" +
                            baseFolder +
                            c.getImageKey();

            r.setImageUrl(imageUrl);
        }

        return r;
    }
}
