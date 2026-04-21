package com.example.demo;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/demo")
public class DemoController {
	@Autowired
	private Feignclient client;
	@GetMapping
	public String getmsg1() {
	    String msg=client.getmsg();
		String msg1="Welcome to MicroService";
		return msg+msg1;
	}

}
