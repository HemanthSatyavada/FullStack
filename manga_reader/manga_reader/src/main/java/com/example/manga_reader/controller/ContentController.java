package com.example.manga_reader.controller;

import com.example.manga_reader.model.ContentResponse;
import com.example.manga_reader.service.ContentService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/content")
public class ContentController {

    private final ContentService service;

    public ContentController(ContentService service) {
        this.service = service;
    }

    @PostMapping(value = "/upload", consumes = "multipart/form-data")
    public ResponseEntity<ContentResponse> upload(
            @RequestPart("pdf") MultipartFile pdf,
            @RequestPart("image") MultipartFile image,
            @RequestParam("title") String title,
            @RequestParam("genre") String genre,
            @RequestParam("type") String type,
            @RequestParam("uploaderId") Long uploaderId
    ) {
        return ResponseEntity.ok(
                service.upload(pdf, image, title, genre, type, uploaderId)
        );
    }

    @GetMapping
    public List<ContentResponse> list() {
        return service.listAll();
    }

    @GetMapping("/{id}")
    public ContentResponse get(@PathVariable Long id) {
        return service.getById(id);
    }
}
