package com.example.mail.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.mail.Model.Slide;

public interface SlideRepository extends JpaRepository <Slide,Long> {

}
