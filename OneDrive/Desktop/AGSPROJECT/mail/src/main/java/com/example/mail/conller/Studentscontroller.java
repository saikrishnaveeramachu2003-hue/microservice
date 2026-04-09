package com.example.mail.conller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.mail.Model.Students;
import com.example.mail.repository.Studentsrepo;
import com.example.mail.service.Studentsservice;

@RestController
@RequestMapping("/students")
@CrossOrigin(origins = "*") 
public class Studentscontroller {

    @Autowired
    private Studentsservice service;
    @Autowired

    private Emailservice emailService;
    @Autowired
    private Studentsrepo repo;

    // Add student
    @PostMapping("/add")
    public Students createStudent(@RequestBody Students students) {
        return service.create(students);
    }

    // Get all students
    @GetMapping("/all")
    public List<Students> getAllStudents() {
        return service.getall();
    }
    @GetMapping("/{regno}")
    public Students getStudent(@PathVariable String regno) {
        return service.getbyregno(regno);
    }



    // Update student
    @PutMapping("/update")
    public Students updateStudent(@RequestBody Students students) {

        // Save student in database
        Students savedStudent = service.update(students);

        // Send email after saving
        emailService.sendStudentMail(
                savedStudent.getEmail(),
                savedStudent.getName(),
                savedStudent.getCourse()
        );

        return savedStudent;
    }

    // Delete student
 
    @DeleteMapping("/{regno}")
    public void deleteStudent(@PathVariable String regno) {
        service.deleteByRegNo(regno);
    }


    // Search by name
    @GetMapping("/search/name/{name}")
    public List<Students> searchByName(@PathVariable String name) {
        return repo.findByNameContaining(name);
    }

    // Search by email
    @GetMapping("/search/email/{email}")
    public Optional<Students> searchByEmail(@PathVariable String email) {
        return repo.findByEmail(email);
    }

    // Search by phone
    @GetMapping("/search/number/{number}")
    public Optional<Students> searchByNumber(@PathVariable String number) {
        return repo.findByNumber(number);
    }
    @GetMapping("/students/pending")
    public List<Students> getPendingStudents() {
        return service.getPendingStudents();
    }

}