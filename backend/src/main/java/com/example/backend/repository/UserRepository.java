package com.example.backend.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.backend.entity.User;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);

    // Méthode pour récupérer un user par son id (optionnelle car déjà fournie par JpaRepository)
    Optional<User> findById(Long id);
}
