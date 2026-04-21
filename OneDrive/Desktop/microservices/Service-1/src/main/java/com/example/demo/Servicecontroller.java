package com.example.demo;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/service")
public class Servicecontroller {
	@GetMapping
	public String getmsg() {
		String msg="Hello";
		return msg;
	}

}
