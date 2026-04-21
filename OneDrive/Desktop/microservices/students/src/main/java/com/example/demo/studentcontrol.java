package com.example.demo;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import lombok.AllArgsConstructor;

@RestController
@AllArgsConstructor

@RequestMapping("/student")

public class studentcontrol {
	
	private studentservice service;
	@PostMapping
	public ResponseEntity <student> create(@RequestBody student student){
		student students=service.create(student);
		return new ResponseEntity<>(students,HttpStatus.CREATED);
	}
	@GetMapping
	public ResponseEntity <List<studentdto>>getall(){
		List<studentdto> student=service.getall();
		return new ResponseEntity<>(student,HttpStatus.CREATED);
	}
	@GetMapping("/{id}")
	public ResponseEntity <studentdto> get(@PathVariable("id") int sid){
		studentdto students=service.getbyid(sid);
		return new ResponseEntity <>(students,HttpStatus.CREATED);
	}
	@PutMapping("/{id}")
	public ResponseEntity <student> update(@PathVariable("id") int sid,@RequestBody student student){
		student students=service.update(student);
		return new ResponseEntity<>(students,HttpStatus.CREATED);
	}
	@DeleteMapping("/{id}")
	public ResponseEntity <String> delete(@PathVariable("id") int sid){
		service.getbyid(sid);
		return new ResponseEntity<>("delete successfully",HttpStatus.CREATED);
		
	}
	
	

}
