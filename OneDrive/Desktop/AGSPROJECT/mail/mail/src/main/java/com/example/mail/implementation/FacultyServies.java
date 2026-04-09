package com.example.mail.implementation;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.mail.Model.Faculty;
import com.example.mail.repository.FacultyRepository;

import lombok.AllArgsConstructor;
@Service
@AllArgsConstructor
public class FacultyServies {

	
	@Autowired
	public FacultyRepository repo;
	public Faculty createFaculty(Faculty faculty) {
		return repo.save(faculty);
	}

	
	public List<Faculty> getallFaculty() {
		return repo.findAll();
	}

	
	public Faculty updateFaculty(Faculty faculty) {
		Faculty exciting =repo.findById(faculty.getId()).get();
		exciting.setName(faculty.getName());
		exciting.setRole(faculty.getRole());
		exciting.setImage(faculty.getImage());
		
		return repo.save(exciting);
	}
	
	public void deleteFaculty(Long rid) {
		repo.deleteById(rid);
		
	}

	
	public Faculty getbyidFaculty(Long id) {
		Optional <Faculty> Faculty=repo.findById(id);
		return Faculty.get();
	}

}
