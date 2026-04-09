package com.example.mail;

import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AdminloginRepository extends JpaRepository<Adminlogin, String> {

    Optional<Adminlogin> findByUsername(String username);
    Optional<Adminlogin> findByEmail(String email);
}
