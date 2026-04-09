package com.example.mail.implementation;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.mail.Model.Students;
import com.example.mail.repository.Studentsrepo;
import com.example.mail.repository.feerepo;
import com.example.mail.service.Studentsservice;

import jakarta.transaction.Transactional;

@Service
public class Studentsimpl implements Studentsservice {

    @Autowired
    private Studentsrepo repo;
    @Autowired
    private feerepo feerepository;

    public Students create(Students students) {
        return repo.save(students);
    }

    @Override
    public List<Students> getall() {
        return repo.findAll();
    }

    @Override
    public Students update(Students students) {
        return repo.save(students);
    }

   
   

    @Override
    public Students getbyregno(String regno) {
        return repo.findByRegNo(regno).orElse(null);
    }
    @Override
    public List<Students> getPendingStudents() {

        return repo.findAll()
            .stream()
            .filter(s -> {

                Double total = s.getTotalFees() != null ? s.getTotalFees() : 0;
                Double paid = s.getPaidFee() != null ? s.getPaidFee() : 0;

                return (total - paid) > 0;   // ✅ correct logic

            })
            .toList();
    }
    @Transactional
	@Override
	public void deleteByRegNo(String regno) {
    	feerepository.deleteByStudent_RegNo(regno); 
		 repo.deleteByRegNo(regno);
		
	}

	
}