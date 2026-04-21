package com.example.demo;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import lombok.AllArgsConstructor;
@Service
@AllArgsConstructor
public class courseimp implements courseservice{
     private courserepo repo;
	@Override
	public course create(course course) {
		
		return repo.save(course);
	}

	@Override
	public List<course> getall() {
		
		return repo.findAll();
	}

	@Override
	public course update(course course) {
		course exciting =repo.findById(course.getSid()).get();
		exciting.setCoursename(course.getCoursename());
		exciting.setFee(course.getFee());
		exciting.setDuration(course.getDuration());
		return repo.save(exciting);
	}

	@Override
	public void delete(int sid) {
		repo.deleteById(sid);
		
	}

	@Override
	public course getbyid(int sid) {
		Optional <course> course=repo.findById(sid);
		return course.get();
	}

}
