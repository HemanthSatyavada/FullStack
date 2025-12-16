package com.example.manga_reader.controller;



import com.example.manga_reader.model.ContentRequest;
import com.example.manga_reader.model.ContentResponse;
import com.example.manga_reader.service.ContentService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/content")
public class ContentController {
    private final ContentService service;

    public ContentController(ContentService service) { this.service = service; }

    @PostMapping("/upload")
    public ResponseEntity<ContentResponse> upload(
            @RequestPart("meta") @Valid ContentRequest meta,
            @RequestPart("file") MultipartFile file) {

        ContentResponse res = service.upload(meta, file);
        return ResponseEntity.ok(res);
    }

    @GetMapping
    public List<ContentResponse> list() {
        return service.listAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ContentResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(service.getById(id));
    }

    @GetMapping("/{id}/download")
    public ResponseEntity<String> download(@PathVariable Long id) {
        ContentResponse res = service.getById(id);
        return ResponseEntity.ok(res.getPdfUrl()); // frontend can use this URL/key to open/download
    }
}

