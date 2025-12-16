package com.example.manga_reader.controller;

import com.example.manga_reader.model.RegisterUserRequest;
import com.example.manga_reader.model.RegisterUserResponse;
import com.example.manga_reader.entity.User;
import com.example.manga_reader.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {
    private final UserService service;
    public UserController(UserService service) { this.service = service; }

    @PostMapping("/register")
    public ResponseEntity<RegisterUserResponse> register(@Valid @RequestBody RegisterUserRequest req) {
        User u = service.register(req);
        return ResponseEntity.ok(new RegisterUserResponse(u.getId()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<User> get(@PathVariable Long id) {
        return ResponseEntity.ok(service.findById(id));
    }

    @GetMapping("/exists")
    public ResponseEntity<Boolean> emailExists(@RequestParam String email) {
        return ResponseEntity.ok(service.emailExists(email));
    }
}

