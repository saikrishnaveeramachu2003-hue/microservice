package com.example.mail;

import java.util.List;

public interface mailservies {
	 mail createmail(mail mail) ;
	 List<mail>getmail();
	public void sendConfirmationEmail(String to, String name,String course);
	


}
