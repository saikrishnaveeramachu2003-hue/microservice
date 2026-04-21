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
@RequestMapping("/course")
@AllArgsConstructor
public class coursecontroller {
	private courseservice service;
	@PostMapping
	public ResponseEntity <course> create(@RequestBody course course){
		course courses=service.create(course);
		return new ResponseEntity<>(courses,HttpStatus.CREATED);
	}
	@GetMapping
	public ResponseEntity <List<course>> getall(){
		List<course> course=service.getall();
		return new ResponseEntity<>(course,HttpStatus.CREATED);
	}
	@PutMapping("/{id}")
	public ResponseEntity <course> update(@PathVariable("id") int sid,@RequestBody course course ){
		course.setSid(sid);
		course courses=service.update(course);
		return new ResponseEntity<>(courses,HttpStatus.CREATED);
	}
	@DeleteMapping("/{id}")
	public ResponseEntity <String> delete(@PathVariable("id") int sid) {
		service.delete(sid);
		return new ResponseEntity<>("delete sucessfully",HttpStatus.CREATED);
	}
	@GetMapping("/{id}")
	public ResponseEntity <course> getbyid(@PathVariable("id") int sid){
		course course=service.getbyid(sid);
		return new ResponseEntity<>(course,HttpStatus.CREATED);
	}
}
