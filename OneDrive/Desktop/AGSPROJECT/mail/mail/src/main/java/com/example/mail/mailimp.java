package com.example.mail;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class mailimp implements mailservies {

    @Autowired
    private maili mailRepository;  // JPA Repository

    @Autowired
    private emailsender emailServies;  // Email sender

    @Override
    public mail createmail(mail mail) {
    	mail savedMail = mailRepository.save(mail);
        emailServies.sendConfirmationEmail(
                savedMail.getEmail(),
                savedMail.getName(),
                savedMail.getCourse()
        );

        return savedMail;
    }

    @Override
    public List<mail> getmail() {
        return mailRepository.findAll();   
    }

	public void sendConfirmationEmail(String to, String name,String course) {
		emailServies.sendConfirmationEmail(to, name, course);
		
	}

	

 
}
