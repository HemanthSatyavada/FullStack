package com.example.manga_reader.model;


import jakarta.validation.constraints.*;

public class ContentRequest {
    @NotBlank private String title;
    @NotBlank private String genre;
    @NotBlank private String type; // "manga" or "manhwa"
    @NotNull private Long uploaderUserId;


    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getGenre() { return genre; }
    public void setGenre(String genre) { this.genre = genre; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public Long getUploaderUserId() { return uploaderUserId; }
    public void setUploaderUserId(Long uploaderUserId) { this.uploaderUserId = uploaderUserId; }
}
