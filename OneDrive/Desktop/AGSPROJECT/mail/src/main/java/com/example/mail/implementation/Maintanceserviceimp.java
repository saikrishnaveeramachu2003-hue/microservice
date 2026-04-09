package com.example.mail.implementation;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.mail.Model.Maintance;
import com.example.mail.repository.Maintancerepo;
import com.example.mail.service.Maintanceservice;

import lombok.AllArgsConstructor;
@Service 
@AllArgsConstructor
public class Maintanceserviceimp implements Maintanceservice{
	@Autowired
	private Maintancerepo repo;
	

	@Override
	public Maintance createuser(Maintance maintance) {
		
		return repo.save(maintance);
	}

	@Override
	public List<Maintance> getall() {
		
		return repo.findAll();
	}

	@Override
	public Maintance update(Maintance maintance) {

	    Maintance existing = repo.findById(maintance.getId())
	            .orElseThrow(() -> new RuntimeException("Maintenance not found"));

	    // ✅ update fields
	    existing.setName(maintance.getName());
	    existing.setAmount(maintance.getAmount());
	    existing.setType(maintance.getType());

	    return repo.save(existing);
	}

	@Override
	public void delete(int id) {
		repo.deleteById(id);
	
	}
	@Override
	public Double getTotalExpense(String month) {
	    return repo.getTotalExpense(month);
	}


}
