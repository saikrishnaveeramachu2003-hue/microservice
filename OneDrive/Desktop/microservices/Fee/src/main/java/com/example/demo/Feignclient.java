package com.example.demo;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;

@FeignClient(name = "Service-1")
public interface Feignclient {

    @GetMapping
    String getmsg();
}
