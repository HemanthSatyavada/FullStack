package com.example.manga_reader.model;


public class RegisterUserResponse {
    private Long userId;

    public RegisterUserResponse() {}
    public RegisterUserResponse(Long userId) { this.userId = userId; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
}
