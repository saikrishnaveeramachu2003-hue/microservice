package com.example.mail.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.mail.Model.Students;

public interface Studentsrepo extends JpaRepository<Students,Integer>{

    List<Students> findByNameContaining(String name);

    Optional<Students> findByEmail(String email);

    Optional<Students> findByNumber(String number);

    Optional<Students> findByRegNo(String regNo);

	void deleteByRegNo(String regno);

   
    
}