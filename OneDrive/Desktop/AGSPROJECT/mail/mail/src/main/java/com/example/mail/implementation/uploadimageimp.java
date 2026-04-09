package com.example.mail.implementation;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.mail.Model.uploadimage;
import com.example.mail.repository.uploadimagerepo;
import com.example.mail.service.uploadimageservies;

import lombok.AllArgsConstructor;
@Service
@AllArgsConstructor
public class uploadimageimp implements uploadimageservies{
   @Autowired 
	private uploadimagerepo repo;
	@Override
	public uploadimage createimage(uploadimage image) {
		// TODO Auto-generated method stub
		return repo.save(image);
	}

	@Override
	public List<uploadimage> getall() {
		
		return repo.findAll();
	}

	@Override
	public uploadimage updateimage(uploadimage image) {
		uploadimage exticting=repo.findById(image.getId()).get();
		exticting.setImagename(image.getImagename());
		return repo.save(exticting);
	}

	@Override
	public void deleteimage(int id) {
		repo.deleteById(id);
		
	}

	@Override
	public uploadimage getbyid(int id) {
		return repo.findById(id).orElse(null);
		 
		
	}

}
