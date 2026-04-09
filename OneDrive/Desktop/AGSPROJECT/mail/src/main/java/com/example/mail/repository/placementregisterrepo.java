package com.example.mail.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;

import com.example.mail.Model.placementregister;

import jakarta.transaction.Transactional;


public interface placementregisterrepo extends JpaRepository<placementregister,String>{
placementregister findBycompanyname(String companyname);
   @Modifying
   @Transactional
	void deleteBycompanyname(String companyname);
	}
