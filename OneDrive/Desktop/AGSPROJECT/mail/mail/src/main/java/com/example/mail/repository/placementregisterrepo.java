package com.example.mail.repository;

import org.springframework.data.jpa.repository.JpaRepository;


import com.example.mail.Model.placementregister;


public interface placementregisterrepo extends JpaRepository<placementregister,String>{

	

	placementregister findBycompanyname(String companyname);

	String deleteBycompanyname(String companyname);
	}
