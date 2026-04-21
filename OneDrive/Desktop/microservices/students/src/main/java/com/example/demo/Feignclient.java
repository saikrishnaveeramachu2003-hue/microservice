package com.example.demo;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

@FeignClient(name = "COURSE")
public interface Feignclient {
    @GetMapping("/course/{sid}")
    studentdto getCourseByStudentId(@PathVariable("sid") int sid);
   

	
    }

    

 