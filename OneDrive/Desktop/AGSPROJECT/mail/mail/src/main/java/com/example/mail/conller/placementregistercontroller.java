package com.example.mail.conller;

import java.util.List;


import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.mail.Model.placementregister;
import com.example.mail.service.placementregisterservies;

import lombok.AllArgsConstructor;

@RestController
@AllArgsConstructor
@CrossOrigin(origins = {"http://localhost:5173","http://localhost:5174","http://localhost:4173"})
@RequestMapping("/placementregister")
public class placementregistercontroller {
	
	
	private placementregisterservies services;
	@PostMapping()
	public ResponseEntity <placementregister>create (@RequestBody placementregister register){
		placementregister registers=services.create(register);
		return new ResponseEntity<>(registers,HttpStatus.CREATED);
	}
	@GetMapping()
	public ResponseEntity <List<placementregister>> getall(){
		List <placementregister> register=services.getall();
		return new ResponseEntity<>(register,HttpStatus.CREATED);
	}
	@PutMapping("{companyaname}")
	public ResponseEntity <placementregister> update(@PathVariable("companyname") String companyname,@RequestBody placementregister register){
		register.setCompanyname(companyname);
		placementregister registera=services.update(register);
		return new ResponseEntity<>(registera,HttpStatus.CREATED);
		
	}
	@DeleteMapping("{companyname}")
	public ResponseEntity <String> delete (@PathVariable("companyname") String companyname){
		services.delete(companyname);
		return new ResponseEntity <>("deletesuccessfully",HttpStatus.CREATED) ;
	}
	@GetMapping("{companyname}")
	public ResponseEntity <placementregister> getbyid(@PathVariable("companyname") String companyname){
		placementregister register=services.getbycompanyname(companyname);
		return new ResponseEntity<>(register,HttpStatus.CREATED);
		
	}
}
