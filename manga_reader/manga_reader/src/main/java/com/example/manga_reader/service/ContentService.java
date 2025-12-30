package com.example.manga_reader.service;

import com.example.manga_reader.model.ContentResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface ContentService {

    ContentResponse upload(
            MultipartFile pdf,
            MultipartFile image,
            String title,
            String genre,
            String type,
            Long uploaderId
    );

    List<ContentResponse> listAll();

    ContentResponse getById(Long id);

    List<ContentResponse> getByType(String type);

    List<ContentResponse> getByGenre(String genre);
}
