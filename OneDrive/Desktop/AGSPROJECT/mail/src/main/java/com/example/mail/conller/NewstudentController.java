package com.example.mail.conller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.mail.Model.Newstudent;
import com.example.mail.implementation.NewstudentService;

import lombok.AllArgsConstructor;


@RestController
@RequestMapping("/register")
@AllArgsConstructor
@CrossOrigin(origins = "*")
public class NewstudentController {
	@Autowired
	private NewstudentService service;
	
	@PostMapping
	public ResponseEntity<Newstudent> create(@RequestBody Newstudent newstudent){
		Newstudent saved=service.create(newstudent);
		
		service.sendEmail(saved.getEmail(), saved.getName(),saved.getCourse());
	
		return new ResponseEntity<> (saved,HttpStatus.CREATED);
	}
	
	@GetMapping
	public ResponseEntity<List<Newstudent>> display(){
		List<Newstudent> show=service.display();
		return new ResponseEntity<> (show,HttpStatus.CREATED);
		
	}

}
