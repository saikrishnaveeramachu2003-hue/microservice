package com.example.mail;

import java.time.LocalDateTime;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Adminlogin {

    @Column(nullable = false, unique = true)
    private String username;

    @Column(nullable = false)
    private String password;

    @Id
    @Column(nullable = false)
    private String email;

    @Column(length = 6)
    private String otp;

    private LocalDateTime otpExpiry;

    @Column(nullable = false)
   
    private Boolean verified = false;
    @Column(nullable = false)
    private Boolean approved = false;

    @Column(nullable = false)
    private int loginAttempts = 0;

    @Column(nullable = true)   // 👈 CHANGE THIS
    private LocalDateTime lockUntil;
 

}
