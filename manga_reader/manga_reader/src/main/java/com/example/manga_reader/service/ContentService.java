package com.example.manga_reader.service;

import com.example.manga_reader.model.ContentRequest;
import com.example.manga_reader.model.ContentResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface ContentService {
    ContentResponse upload(MultipartFile file, String title, String genre, String type, Long uploaderUserId);
    List<ContentResponse> listAll();
    ContentResponse getById(Long id);
}

