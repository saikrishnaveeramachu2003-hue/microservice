package com.example.demo;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

@Service
public class Feeimp implements Feeservice {
	@Autowired
     private Feerepo repo;
	@Override
	public Fee create(Fee fee) {
		
		return repo.save(fee);
	}

	@Override
	public List<Fee> getall() {
		// TODO Auto-generated method stub
		return repo.findAll();
	}

	@Override
	public Fee update(Fee fee) {
		Fee exciting=repo.findById(fee.getId()).get();
		exciting.setName(fee.getName());
		exciting.setAmount(fee.getAmount());
		exciting.setDescription(fee.getDescription());
		
		return repo.save(exciting);
	}

	@Override
	public void delete(int id) {
		  repo.deleteById(id);
		 
		
	}

	@Override
	public  Fee getbyid(int id) {
		Optional <Fee> fees=repo.findById(id);
		return fees.get();
	}
    
    
}
