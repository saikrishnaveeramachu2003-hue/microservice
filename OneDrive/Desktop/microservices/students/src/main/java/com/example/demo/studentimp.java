package com.example.demo;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import lombok.AllArgsConstructor;
@Service
@AllArgsConstructor
public class studentimp implements studentservice{
	private studentrepo repo;
	private Feignclient client;

	@Override
	public student create(student student) {
		
		return repo.save(student);
		
	}
	@Override
	public List<studentdto> getall() {

	    List<student> students = repo.findAll();

	    return students.stream().map(s -> {

	        studentdto course;

	        try {
	            // call course service
	            course = client.getCourseByStudentId(s.getSid());
	        } catch (Exception e) {
	            
	            course = new studentdto();
	            course.setCoursename("Not Available");
	            course.setFee(0);
	            course.setDuration("N/A");
	        }

	        studentdto dto = new studentdto();

	        dto.setSid(s.getSid());
	        dto.setSname(s.getSname());
	        dto.setPhonenumber(s.getPhonenumber());
	        dto.setEmail(s.getEmail());

	        dto.setCoursename(course.getCoursename());
	        dto.setFee(course.getFee());
	        dto.setDuration(course.getDuration());

	        return dto;

	    }).toList();
	}


	@Override
	public student update(student student) {
		student exciting=repo.findById(student.getSid()).get();
		exciting.setSname(student.getSname());
		exciting.setPhonenumber(student.getPhonenumber());
		exciting.setEmail(student.getEmail());
		
		return repo.save(exciting);
	}

	@Override
	public void delete(int sid) {
		repo.deleteById(sid);
		
	}

	@Override
	public studentdto getbyid(int sid) {
		student course=repo.findById(sid)
				 .orElseThrow(() -> new RuntimeException("student not found"));
		studentdto courses=client.getCourseByStudentId(sid);
		studentdto response=new studentdto();
		response.setSid(courses.getSid());
		response.setSname(course.getSname());
		response.setCoursename(courses.getCoursename());
		response.setFee(courses.getFee());
		response.setDuration(courses.getDuration());
		response.setPhonenumber(course.getPhonenumber());
		response.setEmail(course.getEmail());
		return response;
	}
	
	
	


	

}
