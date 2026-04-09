package com.example.mail;

import org.springframework.data.jpa.repository.JpaRepository;

public interface maili extends JpaRepository<mail,Long>{

	String deleteById(int id);
	

}
