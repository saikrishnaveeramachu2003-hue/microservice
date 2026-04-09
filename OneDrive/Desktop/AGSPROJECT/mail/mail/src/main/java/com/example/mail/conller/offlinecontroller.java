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
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.mail.Model.offline;
import com.example.mail.service.offlineservies;

import lombok.AllArgsConstructor;

@RestController
@AllArgsConstructor
@RequestMapping("/offline")
@CrossOrigin(origins = {"http://localhost:5173","http://localhost:5174","http://localhost:4173"})
public class offlinecontroller {
	@Autowired
	private offlineservies servies;
	@PostMapping
	public ResponseEntity <offline> create(@RequestBody offline offline){
		offline offlines=servies.create(offline);
		return new ResponseEntity <>(offlines,HttpStatus.CREATED);
	}
	@GetMapping
	public ResponseEntity <List<offline>> getall(){
		List <offline> offline=servies.getall();
		return new ResponseEntity <>(offline,HttpStatus.CREATED);
		
	}
	@PutMapping("{id}")
	public ResponseEntity <offline> update(@PathVariable("id") int sno,@RequestBody offline offline){
		offline.setSno(sno);
		offline offlines=servies.update(offline);
		return new ResponseEntity <>(offlines,HttpStatus.CREATED);
	}
	@DeleteMapping("{id}")
	public ResponseEntity <String> delete (@PathVariable("id") int sno){
		servies.delete(sno);
		return new ResponseEntity <>("Record delete Succesfully",HttpStatus.CREATED);
	}
	@GetMapping("{id}")
	public ResponseEntity <offline> offline(@PathVariable("id") int sno){
		offline offlines=servies.getbyid(sno);
		return new ResponseEntity <>(offlines,HttpStatus.CREATED);
		
	}

}
