package com.example.mail.conller;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.mail.Model.Maintance;
import com.example.mail.service.Maintanceservice;

import org.springframework.web.bind.annotation.RequestBody; 

@RestController
@RequestMapping("/maintance")
@CrossOrigin(origins = "*")


public class Maintancecontroller {
	@Autowired
	private Maintanceservice service;
	
	@PostMapping
	public ResponseEntity <Maintance> create(@RequestBody Maintance maintance){
		Maintance maintances=service.createuser(maintance);
		return new ResponseEntity <>(maintances,HttpStatus.CREATED);
		
	}
	@GetMapping 
	public ResponseEntity <List<Maintance>> getall(){
		List<Maintance> maintance=service.getall();
		return new ResponseEntity<>(maintance,HttpStatus.CREATED);
	}
	@PutMapping("/{id}")
	public ResponseEntity <Maintance> update (@PathVariable("id") int id, @RequestBody Maintance maintance){
		maintance.setId(id);
		Maintance maintances=service.update(maintance);
		
		return new ResponseEntity <>(maintances,HttpStatus.CREATED);
		
	}
	@DeleteMapping("/{id}")
	public ResponseEntity <String> delete (@PathVariable("id")int id){
		service.delete(id);
		return new ResponseEntity <>("delete succesfully",HttpStatus.CREATED);
		
	}
	@GetMapping("/total/{month}")
	public Double getTotalExpense(@PathVariable String month) {
	    return service.getTotalExpense(month);
	}
	@GetMapping("/category/{month}")
	public Double getCategory(@PathVariable String month) {
	    return service.getTotalExpense(month);
	}

}
