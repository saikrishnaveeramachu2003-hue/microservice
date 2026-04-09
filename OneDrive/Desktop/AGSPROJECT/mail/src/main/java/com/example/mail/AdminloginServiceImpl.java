package com.example.mail;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AdminloginServiceImpl implements AdminloginService {

    @Autowired
    private AdminloginRepository repo;

    @Autowired
    private EmailSenderr emailSender;

    @Autowired
    private BCryptPasswordEncoder encoder;

    
    @Override
    public String register(Adminlogin admin) {

        if (repo.existsById(admin.getEmail())) {
            return "EMAIL ALREADY REGISTERED";
        }

        admin.setPassword(encoder.encode(admin.getPassword()));

        String otp = String.format("%06d",
                new SecureRandom().nextInt(1_000_000));

        admin.setOtp(otp);
        admin.setOtpExpiry(LocalDateTime.now().plusMinutes(5));
        admin.setVerified(false);
        admin.setApproved(false);
        admin.setLoginAttempts(0);
        admin.setLockUntil(null);

        repo.save(admin);

        emailSender.sendOtpEmail(
                admin.getEmail(),
                admin.getUsername(),
                otp
        );

        return "OTP SENT TO EMAIL";
    }

  
    @Override
    public String verifyOtp(String email, String otp) {

        Adminlogin admin = repo.findByEmail(email).orElse(null);

        if (admin == null) return "INVALID REQUEST";

        if (admin.getOtpExpiry() == null ||
            LocalDateTime.now().isAfter(admin.getOtpExpiry()))
            return "OTP EXPIRED";

        if (!otp.equals(admin.getOtp()))
            return "INVALID OTP";

        admin.setVerified(true);
        admin.setOtp(null);
        admin.setOtpExpiry(null);

        repo.save(admin);

        
        System.out.println("VERIFY OTP STARTED");
        String approvalLink =
                "http://16.112.140.250:5700/admin/approve?email=" + admin.getEmail();
        

String denyLink =
        "http://16.112.140.250:5700/admin/deny?email=" + admin.getEmail();

        try {
            emailSender.sendManagerApprovalMail(
                    "vsaikrishna2003@gmail.com",
                    admin.getUsername(),
                    approvalLink,
                    denyLink
            );
            System.out.println("APPROVAL MAIL SENT SUCCESSFULLY");
        } catch (Exception e) {
            System.out.println("APPROVAL MAIL FAILED");
            e.printStackTrace();
        }


        return "OTP VERIFIED. WAITING FOR MANAGER APPROVAL";
    }

    
    public String approveAdmin(String email) {

        Adminlogin admin = repo.findByEmail(email).orElse(null);
        if (admin == null) return "INVALID EMAIL";

        admin.setApproved(true);
        repo.save(admin);

        return "ADMIN APPROVED SUCCESSFULLY";
    }

    
   
    @Override
    public String login(String username, String password) {

        Adminlogin admin = repo.findByUsername(username).orElse(null);

       
        if (admin == null) {
            return "INVALID CREDENTIALS";
        }

        // 🔐 OTP not verified
        if (!admin.getVerified()) {
            return "PLEASE VERIFY OTP FIRST";
        }

        // 👨‍💼 Not approved
        if (!admin.getApproved()) {
            return "WAITING FOR MANAGER APPROVAL";
        }

        // 🔓 Unlock if lock expired
        if (admin.getLockUntil() != null &&
            admin.getLockUntil().isBefore(LocalDateTime.now())) {

            admin.setLockUntil(null);
            admin.setLoginAttempts(0);
        }

        // 🔒 If still locked
        if (admin.getLockUntil() != null &&
            admin.getLockUntil().isAfter(LocalDateTime.now())) {

            return "ACCOUNT LOCKED. TRY AFTER 1 HOUR";
        }

        // ❌ Wrong password
        if (!encoder.matches(password, admin.getPassword())) {

            int attempts = admin.getLoginAttempts() + 1;
            admin.setLoginAttempts(attempts);

            int remaining = 3 - attempts;

            // 1st & 2nd attempt
            if (attempts < 3) {

                emailSender.sendWrongAttemptMail(
                        admin.getEmail(),
                        remaining
                );

                repo.save(admin);
                return "WRONG PASSWORD. Remaining attempts: " + remaining;
            }

            // 3rd attempt → Lock account
            admin.setLockUntil(LocalDateTime.now().plusHours(1));
            admin.setLoginAttempts(0);

            emailSender.sendAccountLockedMail(admin.getEmail());

            repo.save(admin);
            return "ACCOUNT LOCKED FOR 1 HOUR";
        }

        // ✅ SUCCESS LOGIN
        admin.setLoginAttempts(0);
        admin.setLockUntil(null);

        repo.save(admin);
        return "LOGIN SUCCESS";
    }

}
