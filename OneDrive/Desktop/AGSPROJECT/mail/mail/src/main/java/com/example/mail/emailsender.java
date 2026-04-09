package com.example.mail;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
@Service
public class emailsender {
	  @Autowired
	    private JavaMailSender mailSender;

	    public void sendConfirmationEmail(String to, String name,String course) {

	        SimpleMailMessage msg = new SimpleMailMessage();
	        msg.setTo(to);
	        msg.setSubject("Registration Successful");
	        msg.setText(
	            "Hello " + name + ",\n\n" +
	            "Your registration is successful!\n" +
	            "Course Name: " + course + ",\n\n" +
	            "Thank you for joining us.\n\n" +
	            "Regards,\nYour Application Team" 
	        );

	        mailSender.send(msg);
	    }

		


}
