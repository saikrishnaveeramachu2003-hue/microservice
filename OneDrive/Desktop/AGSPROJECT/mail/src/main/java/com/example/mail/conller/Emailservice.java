package com.example.mail.conller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

import jakarta.mail.internet.MimeMessage;

@Service
public class Emailservice {

    @Autowired
    private JavaMailSender mailSender;

    public void sendStudentMail(String email,String name,String course){

        try {

            MimeMessage message = mailSender.createMimeMessage();

            MimeMessageHelper helper = new MimeMessageHelper(message, true);

            helper.setTo(email);
            helper.setSubject("Student Admission Confirmation");

            String htmlContent = """
            <div style="font-family: Arial; padding:20px;">
                
                <h2 style="color:#224abe;">Student Admission Confirmation</h2>
                
                <p>Hello <b style="color:#000;">%s</b>,</p>

                <p>Your admission for the course 
                <b style="color:#1cc88a; font-size:16px;">%s</b>
                has been <b style="color:green;">successfully completed</b>.</p>

                <br/>

                <div style="background:#f8f9fc; padding:15px; border-radius:6px;">
                    <p><b>Student Name:</b> %s</p>
                    <p><b>Course:</b> %s</p>
                </div>

                <br/>

                <p style="color:#555;">
                    SEE THE DOWN MESSAGE.
                </p>

                <hr/>

                <p style="font-size:12px;color:#888;">
                    WHERE ARE YOU.
                </p>

            </div>
            """.formatted(name, course, name, course);

            helper.setText(htmlContent, true);

            mailSender.send(message);

        } catch (Exception e) {
            e.printStackTrace();
        }

    }
}