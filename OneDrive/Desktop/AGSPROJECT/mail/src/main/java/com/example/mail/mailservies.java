package com.example.mail;

import java.util.List;

public interface mailservies {
	mail createmail(mail mail);
	List<mail> getmail();
	void sendConfirmationEmail(configructionclass dto);
	String delete(Long id);
	void markJoined(Long id); 
}
