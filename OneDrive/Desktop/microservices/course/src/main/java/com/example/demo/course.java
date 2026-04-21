package com.example.demo;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Data;

@Entity
@Data

public class course {
	@Id
	private int sid;
	@Column(nullable=false)
	private String coursename;
	@Column(nullable=false)
	private double fee;
	@Column(nullable=false)
	private String duration;

}
