package com.example.mail.implementation;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.mail.Model.placementregister;
import com.example.mail.repository.placementregisterrepo;
import com.example.mail.service.placementregisterservies;
@Service
public class placementregisterimp implements placementregisterservies{
    @Autowired
    private placementregisterrepo repo;
	@Override
	public placementregister create(placementregister register) {
		
		return repo.save(register);
	}

	@Override
	public List<placementregister> getall() {
		
		return repo.findAll();
	}

	@Override
	public placementregister update(placementregister register) {
		placementregister exciting=repo.findBycompanyname(register.getCompanyname());
		exciting.setEducationalqualification(register.getEducationalqualification());
		exciting.setYearofpassout(register.getYearofpassout());
		exciting.setBond(register.getBond());
		exciting.setRegistrationlink(register.getRegistrationlink());
		exciting.setSalary(register.getSalary());
		
		return repo.save(exciting);
	}

	@Override
	public String delete(String companyname) {
		
		return repo.deleteBycompanyname(companyname);
	}

	@Override
	public placementregister getbycompanyname(String companyname) {
		return repo.findBycompanyname(companyname);
		}

}
