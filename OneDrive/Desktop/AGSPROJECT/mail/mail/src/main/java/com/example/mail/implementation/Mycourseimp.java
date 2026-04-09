package com.example.mail.implementation;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.mail.Model.Mycourse;
import com.example.mail.repository.Mycourserep;
import com.example.mail.service.Mycourseservies;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class Mycourseimp implements Mycourseservies {

    @Autowired
    private Mycourserep mycourserepository;

    @Override
    public Mycourse createmycourse(Mycourse mycourse) {
        return mycourserepository.save(mycourse);
    }

    @Override
    public List<Mycourse> getallcourse() {
        return mycourserepository.findAll();
    }

    @Override
    public Mycourse updatecourse(Mycourse mycourse) {
        Mycourse existing = mycourserepository.findById(mycourse.getId())
            .orElseThrow(() -> new RuntimeException("Course not found with id: " + mycourse.getId()));

        existing.setCoursename(mycourse.getCoursename());
        existing.setTrainername(mycourse.getTrainername());
        existing.setCategory(mycourse.getCategory());
        existing.setCourserating(mycourse.getCourserating());
        existing.setStartdate(mycourse.getStartdate());
        existing.setDuration(mycourse.getDuration());
        existing.setCourseimage(mycourse.getCourseimage());

        return mycourserepository.save(existing);
    }

    @Override
    public void deletecourse(Long coursid) {
        mycourserepository.deleteById(coursid);
    }

    @Override
    public Mycourse getbyid(Long coursid) {
        return mycourserepository.findById(coursid)
            .orElseThrow(() -> new RuntimeException("Course not found with id: " + coursid));
    }
}
