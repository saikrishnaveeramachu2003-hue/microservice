package com.example.mail.implementation;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import com.example.mail.Model.Newstudent;
import com.example.mail.repository.NewstudentRepo;

@Service
public class NewstudentService {
	@Autowired
	private NewstudentRepo repo;
	
	@Autowired
	private JavaMailSender mailSender;
	
	public Newstudent create(Newstudent newstudent) {
		return repo.save(newstudent);
	}
	
	public List<Newstudent> display(){
		return repo.findAll();
	}
	
	//Welcome Email
	public void sendEmail(String to,String name ,String course) {
		SimpleMailMessage msg = new SimpleMailMessage();
        msg.setTo(to);
        msg.setSubject("Registration on SSSIT");
        msg.setText(
        		"Hello " + name + " ,\n\n" +
        			    "We are pleased to inform you that your registration"+course+".\n\n"+" has been successfully completed.\n"+
        				"We look forward to supporting you on your journey.Thank you for choosing SSSIT.\n\n" +
        			    "Best regards,\n" +
        			    "SSSIT Admin"
        );

        mailSender.send(msg);

	}

}
