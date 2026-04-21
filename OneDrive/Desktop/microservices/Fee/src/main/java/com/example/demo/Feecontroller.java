package com.example.demo;


import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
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
@RestController
@RequestMapping("/fee")

public class Feecontroller {
	@Autowired
	private Feeservice service;
	@PostMapping()
	public ResponseEntity <Fee> create (@RequestBody Fee fee){
		Fee fees=service.create(fee);
		return new ResponseEntity<>(fees,HttpStatus.CREATED) ;
		
	}
	@GetMapping()
	public ResponseEntity <List<Fee>>getall(){
		List <Fee> fee=service.getall();
		return new ResponseEntity <>(fee,HttpStatus.OK);
		
	}
	@PutMapping("/{id}")
	public ResponseEntity <Fee> update (@PathVariable ("id") int id,@RequestBody Fee fee ){
		Fee fees=service.update(fee);
		return new ResponseEntity<>(fees,HttpStatus.CREATED);
		
	}
	@DeleteMapping("/{id}")
	public ResponseEntity <String> delete  (@PathVariable ("id") int id){
	service.delete(id);
		return new ResponseEntity<>("delete succesfully",HttpStatus.CREATED);
		
	}
	@GetMapping("/{id}")
	public ResponseEntity <Fee> getbyid(@PathVariable ("id") int id){
		Fee fees=service.getbyid(id);
		return new ResponseEntity<>(fees,HttpStatus.CREATED);
	}
}
