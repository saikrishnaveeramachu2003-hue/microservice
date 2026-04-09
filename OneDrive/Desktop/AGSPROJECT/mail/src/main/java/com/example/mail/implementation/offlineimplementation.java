package com.example.mail.implementation;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.mail.Model.offline;
import com.example.mail.repository.offlinerepository;
import com.example.mail.service.offlineservies;

import lombok.AllArgsConstructor;
@Service
@AllArgsConstructor
public class offlineimplementation implements offlineservies{
   @Autowired
	private offlinerepository repo;
	@Override
	public offline create(offline offline) {
		
		return repo.save(offline);
	}

	@Override
	public List<offline> getall() {
		
		return repo.findAll();
	}

	@Override
	public offline update(offline offline) {
		offline exciting=repo.findById(offline .getSno()).get();
		exciting.setCourseName(offline.getCourseName());
		exciting.setDate(offline.getDate());
		exciting.setTime(offline.getTime());
		exciting.setFacultyname(offline.getFacultyname());
		exciting.setCategory(offline.getCategory());
		return repo.save(exciting);
	}

	@Override
	public void delete(int sno) {
		repo.deleteById(sno);
		
	}

	@Override
	public offline getbyid(int sno) {
		Optional <offline> offline=repo.findById(sno);
		return offline.get();
	}

}
