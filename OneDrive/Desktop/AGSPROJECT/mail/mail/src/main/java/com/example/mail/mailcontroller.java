package com.example.mail;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import lombok.AllArgsConstructor;

@RestController
@AllArgsConstructor
@CrossOrigin(origins = "http://localhost:5173/")
@RequestMapping("/mail")
public class mailcontroller {
	private mailservies mailservies;
	@PostMapping
	public ResponseEntity <mail> createmail(@RequestBody mail mail){
		mail mails=mailservies.createmail(mail);
		return new ResponseEntity <>(mails ,HttpStatus.CREATED);
	}
	@GetMapping
	 public ResponseEntity<List<mail>> getmail(){
		List <mail>mails=mailservies.getmail();
		return new ResponseEntity <>(mails,HttpStatus.CREATED);
		 
	 }
	   @GetMapping("/send")
	    public ResponseEntity<String> sendConfirmationEmail(
	            @RequestParam String email,
	            @RequestParam String name ,
	            @RequestParam String course)
	   {

	        mailservies.sendConfirmationEmail(email, name,course);

	        return new ResponseEntity<>("Confirmation Email Sent!", HttpStatus.OK);
	    }
		
	
	 
	

}
