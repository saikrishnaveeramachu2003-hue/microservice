package com.example.mail.service;

import java.util.List;

import org.springframework.data.jpa.repository.Modifying;

import com.example.mail.Model.Students;

import jakarta.transaction.Transactional;

public interface Studentsservice {
	Students create (Students students);
	List <Students> getall();
	Students update (Students students);
	
	Students getbyregno(String regNo);
	List<Students> getPendingStudents();
	@Modifying
	@Transactional
	void deleteByRegNo(String regno);
	
	

	

}
