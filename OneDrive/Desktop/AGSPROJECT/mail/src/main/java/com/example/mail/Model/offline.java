package com.example.mail.Model;



import java.time.LocalTime;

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
@AllArgsConstructor
@NoArgsConstructor
public class offline {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int sno;
	@Column(nullable=false)
	private String category;
	@Column(nullable=false)
	private String courseName;
	@Column(nullable=false)
	private String date;
	@Column(nullable=false)
	private  String time;
	@Column(nullable=false)
	private String facultyname;
	
	
	

}
