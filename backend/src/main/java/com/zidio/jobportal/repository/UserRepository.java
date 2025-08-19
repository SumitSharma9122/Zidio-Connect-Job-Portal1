package com.zidio.jobportal.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.zidio.jobportal.models.User;

public interface UserRepository extends JpaRepository<User, Integer> {

    // 🔐 For login
    User findByEmailAndPassword(String email, String password);

    // ✅ For registration validation
    boolean existsByEmail(String email);
}
