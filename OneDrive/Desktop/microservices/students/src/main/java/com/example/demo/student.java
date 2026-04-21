package com.example.demo;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Data;
@Entity
@Data
public class student {
	@Id
	private int sid;
	@Column(nullable=false)
	private String sname;
	@Column(nullable=false)
	private Long phonenumber;
	@Column(nullable=false)
	private String email;
}
