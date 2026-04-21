package com.example.demo;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

@FeignClient(name="SERVICE-1")
public interface Feignclient {
	@GetMapping("/service")
	public String getmsg() ;
		
	

}
