package com.example.mail;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "*") 
public class AdminloginController {

    @Autowired
    private AdminloginService service;

    @Autowired
    private AdminloginRepository repo;

    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody Adminlogin admin) {
        return ResponseEntity.ok(service.register(admin));
    }

    @PostMapping("/verify")
    public ResponseEntity<String> verify(@RequestBody OtpRequest req) {
        return ResponseEntity.ok(
                service.verifyOtp(req.getEmail(), req.getOtp())
        );
    }

    @PostMapping("/login")
    public ResponseEntity<String> login(@RequestBody Ammindto req) {
        return ResponseEntity.ok(
                service.login(req.getUsername(), req.getPassword())
        );
    }
    @GetMapping("/approve")
    public ResponseEntity<String> approve(@RequestParam String email) {
    	Adminlogin admin = repo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("USER NOT FOUND"));
        admin.setApproved(true);
        repo.save(admin);
        return ResponseEntity.ok("ADMIN APPROVED SUCCESSFULLY");
    }
    @GetMapping("/deny")
    public String denyAdmin(@RequestParam String email) {

        Adminlogin admin = repo.findByEmail(email).orElse(null);

        if (admin == null) return "INVALID EMAIL";

        repo.delete(admin);

        return "ADMIN REQUEST DENIED";
    }

}
