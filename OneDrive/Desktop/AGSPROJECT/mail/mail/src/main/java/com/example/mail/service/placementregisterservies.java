package com.example.mail.service;

import java.util.List;

import com.example.mail.Model.placementregister;

public interface placementregisterservies {
	placementregister create (placementregister register);
	List<placementregister> getall();
	placementregister update (placementregister register);
	String delete(String companyname);
	placementregister getbycompanyname(String companyname);
	
	
	

}
