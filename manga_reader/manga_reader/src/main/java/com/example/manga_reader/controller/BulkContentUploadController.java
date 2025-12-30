package com.example.manga_reader.controller;

import com.example.manga_reader.service.BulkExcelUploadService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/content")
public class BulkContentUploadController {

    private final BulkExcelUploadService service;

    public BulkContentUploadController(BulkExcelUploadService service) {
        this.service = service;
    }

    @PostMapping(
            value = "/bulk-upload/excel",
            consumes = "multipart/form-data"
    )
    public ResponseEntity<String> bulkUpload(
            @RequestPart("excel") MultipartFile excelFile,
            @RequestParam Long uploaderId
    ) {
        service.uploadFromExcel(excelFile, uploaderId);
        return ResponseEntity.ok("Bulk upload completed successfully");
    }
}
