package com.example.mail.Model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;

@Entity
@Data

public class Maintance {
	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;
	@Column(nullable=false)
    private String type;
	@Column(nullable=false)
    private String name;
	@Column(nullable=false)
    private double amount;
	   
    private String month;

}
