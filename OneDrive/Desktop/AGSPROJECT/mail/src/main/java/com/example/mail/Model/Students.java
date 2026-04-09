package com.example.mail.Model;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Lob;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import lombok.Data;
@Data
@Entity
@Table(name="studentsform")
public class Students {
	    @Id
	    @GeneratedValue(strategy=GenerationType.IDENTITY)
	    private int id;
	    
	    private String regNo;
	    private String name;
	    private String fatherName;
	    private String course;
	    private String facultyName;
	    private Double totalFees;
	    private Double paidFee = 0.0;
	    private Double balanceFee;
	    private String number;
	    private String parentNo;
	    private String email;
	    private LocalDate dateOfJoining;
	    private LocalDate batchDate;
	    private String batchTime;
	    private LocalDate dob;
	    private String address;
	    private String remarks;
	    @Lob
	    @Column(columnDefinition = "LONGTEXT")
	    private String photo;
	    

	    @PrePersist
	    @PreUpdate
	    public void calculateBalanceFee() {

	        if(totalFees == null) {
	            totalFees = 0.0;
	        }

	        if(paidFee == null) {
	            paidFee = 0.0;
	        }

	        balanceFee = totalFees - paidFee;
	    }
}
