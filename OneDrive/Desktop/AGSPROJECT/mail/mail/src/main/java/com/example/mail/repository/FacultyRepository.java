package com.example.mail.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.mail.Model.Faculty;

public interface FacultyRepository extends JpaRepository<Faculty,Long> {

}
