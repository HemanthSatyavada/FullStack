package com.example.manga_reader.service;

import com.example.manga_reader.entity.Content;
import com.example.manga_reader.entity.User;
import com.example.manga_reader.model.ExcelContentRow;
import com.example.manga_reader.repository.ContentRepository;
import com.example.manga_reader.repository.UserRepository;
import com.example.manga_reader.util.ExcelParser;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

@Service
@Transactional
public class BulkExcelUploadService {

    private final ContentRepository contentRepo;
    private final UserRepository userRepo;
    private final S3FileUploadService s3Service;

    @Value("${excel.upload.base-dir}")
    private String baseDir;

    public BulkExcelUploadService(
            ContentRepository contentRepo,
            UserRepository userRepo,
            S3FileUploadService s3Service
    ) {
        this.contentRepo = contentRepo;
        this.userRepo = userRepo;
        this.s3Service = s3Service;
    }

    public void uploadFromExcel(MultipartFile excelFile, Long uploaderId) {

        User uploader = userRepo.findById(uploaderId)
                .orElseThrow(() -> new RuntimeException("Uploader not found"));

        List<ExcelContentRow> rows = ExcelParser.parse(excelFile);

        for (ExcelContentRow row : rows) {

            String title = row.getTitle().trim();


            if (contentRepo.existsByTitleIgnoreCase(title)) {
                System.out.println(title+" already existed");
                continue;
            }

            Path pdfPath = Paths.get(baseDir, row.getPdfFile());
            Path imagePath = Paths.get(baseDir, row.getImageFile());

            String pdfKey = s3Service.upload(pdfPath, "pdfs");
            String imageKey = s3Service.upload(imagePath, "images");

            Content content = toEntity(row, pdfKey, imageKey, uploader);
            contentRepo.save(content);
        }
    }



    private Content toEntity(
            ExcelContentRow row,
            String pdfKey,
            String imageKey,
            User uploader
    ) {
        Content c = new Content();
        c.setTitle(row.getTitle().trim());
        c.setGenre(row.getGenre());
        c.setType(row.getType());
        c.setPdfKey(pdfKey);
        c.setImageKey(imageKey);
        c.setUploader(uploader);
        return c;
    }
}
