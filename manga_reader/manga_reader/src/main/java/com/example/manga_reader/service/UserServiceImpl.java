package com.example.manga_reader.service;

import com.example.manga_reader.model.RegisterUserRequest;
import com.example.manga_reader.entity.User;
import com.example.manga_reader.repository.UserRepository;
import org.springframework.security.crypto.bcrypt.BCrypt;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserServiceImpl implements UserService {
    private final UserRepository repo;

    public UserServiceImpl(UserRepository repo) { this.repo = repo; }

    @Override
    @Transactional
    public User register(RegisterUserRequest req) {
        repo.findByEmail(req.getEmail()).ifPresent(u -> {
            throw new IllegalArgumentException("Email already registered");
        });
        User entity = mapRegisterDtoToEntity(req);
        return repo.save(entity);
    }

    @Override
    public boolean emailExists(String email) {
        return repo.findByEmail(email).isPresent();
    }

    @Override
    public User findById(Long id) {
        return repo.findById(id).orElseThrow(() -> new IllegalArgumentException("User not found"));
    }


    private User mapRegisterDtoToEntity(RegisterUserRequest req) {
        User u = new User();
        u.setFirstName(req.getFirstName());
        u.setLastName(req.getLastName());
        u.setEmail(req.getEmail());
        u.setPhone(req.getPhone());
        String hash = BCrypt.hashpw(req.getPassword(), BCrypt.gensalt());

        // BCrypt.checkpw(rawpassword, storedHash);

        u.setPasswordHash(hash);
        return u;
    }
}

