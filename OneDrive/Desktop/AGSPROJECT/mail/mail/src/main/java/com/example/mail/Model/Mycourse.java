package com.example.mail.Model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Mycourse {
	@Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	@Column(nullable=false)
	private String coursename;
	@Column(nullable=false)
	private String category; 
	@Column(nullable=false)
	private float courserating;
	@Column(nullable=false)
	private String startdate;
	@Column(nullable=false)
	private String trainername;
	@Column(nullable=false)
	private String duration;
	@Column(nullable=false)
	private String courseimage;

}
