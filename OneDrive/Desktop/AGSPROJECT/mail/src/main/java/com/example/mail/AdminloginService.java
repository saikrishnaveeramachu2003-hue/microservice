package com.example.mail;

public interface AdminloginService {
    String register(Adminlogin admin);
    String verifyOtp(String email, String otp);
    String login(String username, String password);
}
