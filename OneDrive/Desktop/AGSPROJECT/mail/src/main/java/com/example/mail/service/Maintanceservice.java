package com.example.mail.service;

import java.util.List;

import com.example.mail.Model.Maintance;

public interface Maintanceservice {
	Maintance createuser (Maintance maintance);
	List <Maintance> getall();
	Maintance update (Maintance maintance);
	void delete (int id);
	Double getTotalExpense(String month);
	
	
	

}
