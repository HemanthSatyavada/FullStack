package com.example.manga_reader.repository;



import com.example.manga_reader.entity.Content;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ContentRepository extends JpaRepository<Content, Long> {
    List<Content> findByType(String type);
    List<Content> findByGenre(String genre);
    boolean existsByTitleIgnoreCase(String title);
}

