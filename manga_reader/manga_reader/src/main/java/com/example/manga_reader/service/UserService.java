package com.example.manga_reader.service;

import com.example.manga_reader.model.RegisterUserRequest;
import com.example.manga_reader.entity.User;

public interface UserService {
    User register(RegisterUserRequest req);
    boolean emailExists(String email);
    User findById(Long id);
}
