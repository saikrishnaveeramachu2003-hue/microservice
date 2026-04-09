package com.example.mail.conller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.mail.Model.Mycourse;
import com.example.mail.service.Mycourseservies;

import lombok.AllArgsConstructor;

@RestController
@AllArgsConstructor
@CrossOrigin(origins = {"http://localhost:5173","http://localhost:5174"})
@RequestMapping("/mycourse")
public class Mycoursecontroller {

    private final Mycourseservies course;

    // CREATE
    @PostMapping
    public ResponseEntity<Mycourse> createmycourse(@RequestBody Mycourse mycourse){
        Mycourse createdCourse = course.createmycourse(mycourse);
        return new ResponseEntity<>(createdCourse, HttpStatus.CREATED);
    }

    // GET ALL
    @GetMapping
    public ResponseEntity<List<Mycourse>> getallcourse(){
        List<Mycourse> courses = course.getallcourse();
        return new ResponseEntity<>(courses, HttpStatus.OK);
    }

    // GET BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Mycourse> getById(@PathVariable("id") Long courdid){
        Mycourse foundCourse = course.getbyid(courdid);
        return new ResponseEntity<>(foundCourse, HttpStatus.OK);
    }

    // UPDATE BY ID
    @PutMapping("/{id}")
    public ResponseEntity<Mycourse> updateCourse(@PathVariable("id") Long courdid, @RequestBody Mycourse mycourse){
        mycourse.setId(courdid);  // set the id from path variable
        Mycourse updatedCourse = course.updatecourse(mycourse);
        return new ResponseEntity<>(updatedCourse, HttpStatus.OK);
    }

    // DELETE BY ID
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteCourse(@PathVariable("id") Long courdid){
        course.deletecourse(courdid);
        return new ResponseEntity<>("Deleted successfully", HttpStatus.OK);
    }
}
