package com.example.mail.implementation;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class emailservices {

    @Autowired
    private JavaMailSender emailSender;

    /* ✅ FEE RECEIPT */
    public void sendFeeReceipt(String email,
                               String name,
                               String course,
                               String regNo,
                               Double totalFee,
                               Double paidFee,
                               Double balance,
                               Double currentPayment) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(email);
        message.setSubject("Fee Payment Receipt");

        message.setText(
                "Hello " + name + ",\n\n" +

                "Your fee payment has been received successfully.\n\n" +

                "Student Details\n" +
                "Reg No : " + regNo + "\n" +
                "Course : " + course + "\n\n" +

                "Payment Details\n" +
                "Paid Now : ₹" + currentPayment + "\n" +
                "Total Paid : ₹" + paidFee + "\n" +
                "Total Fee : ₹" + totalFee + "\n" +
                "Balance Fee : ₹" + balance + "\n\n" +

                "Thank you."
        );

        emailSender.send(message);
    }

    /* ✅ REMINDER EMAIL (FIXED) */
    public void sendReminder(String email, String name, Double balance) {

        SimpleMailMessage message = new SimpleMailMessage();  // ✅ REQUIRED

        message.setTo(email);
        message.setSubject("Fee Payment Reminder");

        message.setText(
                "Dear " + name + ",\n\n" +
                "You have a pending fee of ₹" + balance + ".\n" +
                "Please pay as soon as possible.\n\n" +
                "Thank you."
        );

        emailSender.send(message);  // ✅ CORRECT
    }
    public void sendReminder1(String email, String name, Double balance) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(email);
        message.setSubject("Fee Payment Reminder");

        message.setText(
            "Dear " + name + ",\n\n" +
            "You have a pending fee of ₹" + balance + ".\n" +
            "Please pay as soon as possible.\n\n" +
            "Thank you."
        );

        emailSender.send(message); // ✅ REQUIRED
    }
}