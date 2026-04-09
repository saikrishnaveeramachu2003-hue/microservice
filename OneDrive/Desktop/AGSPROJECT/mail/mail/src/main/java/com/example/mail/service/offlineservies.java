package com.example.mail.service;

import java.util.List;

import com.example.mail.Model.offline;

public interface offlineservies {
	offline create(offline offline);
	List <offline> getall();
	offline update(offline offline);
	void delete(int sno);
	offline getbyid(int sno);
	

}
