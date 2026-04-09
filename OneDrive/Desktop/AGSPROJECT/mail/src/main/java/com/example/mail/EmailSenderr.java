package com.example.mail;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import jakarta.mail.internet.MimeMessage;

@Service
public class EmailSenderr {

    @Autowired
    private JavaMailSender mailSender;

    // ================= OTP MAIL =================
    public void sendOtpEmail(String to, String username, String otp) {

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(to);
        message.setSubject("Your OTP Verification Code");
        message.setText(
                "Hello " + username +
                "\n\nYour OTP is: " + otp +
                "\nValid for 5 minutes."
        );

        mailSender.send(message);
    }

    // ================= APPROVAL MAIL =================
    public void sendManagerApprovalMail(String managerEmail,
                                        String username,
                                        String approveLink,
                                        String denyLink) {

        try {

            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper =
                    new MimeMessageHelper(message, true, "UTF-8");

            helper.setTo(managerEmail);
            helper.setSubject("Admin Access Approval Required");

           String htmlContent =
"<div style='margin:0; padding:0; background-color:#f4f6f9;'>" +

"<table width='100%' cellpadding='0' cellspacing='0' style='background-color:#f4f6f9; padding:20px;'>" +
"<tr>" +
"<td align='center'>" +

"<table width='100%' cellpadding='0' cellspacing='0' style='max-width:600px; background:white; padding:20px; border-radius:8px; font-family:Arial,sans-serif;'>" +

"<tr>" +
"<td>" +
"<h2 style='color:#1e3a8a; margin-top:0;'>New Admin Registration</h2>" +
"</td>" +
"</tr>" +

"<tr>" +
"<td style='font-size:16px; padding:10px 0;'>" +
"<strong>Username:</strong> " + username +
"</td>" +
"</tr>" +

"<tr>" +
"<td style='font-size:14px; color:#555;'>" +
"Please review and take action on this admin registration request." +
"</td>" +
"</tr>" +

"<tr>" +
"<td align='center' style='padding:25px 0;'>" +

"<a href='" + approveLink + "' " +
"style='display:inline-block; width:100%; max-width:250px; background-color:#28a745; color:white; padding:12px; text-decoration:none; border-radius:6px; font-weight:bold; margin-bottom:10px;'>"+
"✅ APPROVE</a>" +

"<br/>" +

"<a href='" + denyLink + "' " +
"style='display:inline-block; width:100%; max-width:250px; background-color:#dc3545; color:white; padding:12px; text-decoration:none; border-radius:6px; font-weight:bold;'>"+
"❌ DENY</a>" +

"</td>" +
"</tr>" +

"<tr>" +
"<td style='font-size:12px; color:#999; padding-top:20px;'>" +
"This request was generated automatically by your system." +
"</td>" +
"</tr>" +

"</table>" +

"</td>" +
"</tr>" +
"</table>" +

"</div>";


            helper.setText(htmlContent, true);
            mailSender.send(message);

            System.out.println("APPROVAL EMAIL SENT SUCCESSFULLY");

        } catch (Exception e) {
            System.out.println("APPROVAL EMAIL FAILED");
            e.printStackTrace();
        }
    }

    // ================= WRONG ATTEMPT =================
    public void sendWrongAttemptMail(String email, int remaining) {

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("Incorrect Password Attempt");
        message.setText(
                "Wrong password entered.\nRemaining attempts: " + remaining
        );

        mailSender.send(message);
    }

    // ================= ACCOUNT LOCK =================
    public void sendAccountLockedMail(String email) {

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(email);
        message.setSubject("Account Locked");
        message.setText(
                "Your account has been locked for 1 hour due to 3 failed attempts."
        );

        mailSender.send(message);
    }
}
