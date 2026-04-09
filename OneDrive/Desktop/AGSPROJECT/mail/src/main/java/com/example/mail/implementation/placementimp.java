package com.example.mail.implementation;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.mail.Model.placement;
import com.example.mail.repository.placementrep;
import com.example.mail.service.placementservies;

import lombok.AllArgsConstructor;
@Service
@AllArgsConstructor

public class placementimp implements placementservies{
   @Autowired
	placementrep repo;
	@Override
	public placement createplacement(placement placement) {
		return repo.save(placement);
	}

	@Override
	public List<placement> getall() {
		return repo.findAll();
	}

	@Override
	public placement updateplacement(placement placement) {
		placement exciting =repo.findById(placement.getId()).get();
		exciting.setRid(placement.getRid());
		exciting.setName(placement.getName());
		exciting.setCompany(placement.getCompany());
		exciting.setRole(placement.getRole());
		exciting.setSimage(placement.getSimage());
		return repo.save(exciting);
	}
	@Override
	public void deleteplacement(Long id) {
		repo.deleteById(id);
		
	}

	@Override
	public placement getbyId(Long id) {
		Optional <placement> placement=repo.findById(id);
		return placement.get();
	}

}
