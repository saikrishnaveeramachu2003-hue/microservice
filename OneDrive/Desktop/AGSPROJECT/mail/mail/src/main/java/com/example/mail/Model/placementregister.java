package com.example.mail.Model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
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
public class placementregister {
	@Id
	private String companyname;
	@Column(nullable=false)
	private String educationalqualification;
	@Column(nullable=false)
	private String yearofpassout;
	@Column(nullable=false)
	private String salary;
	@Column(nullable=false)
	private String skillset;
	@Column(nullable=false)
	private String bond;
	@Column(nullable=false)
	private String registrationlink;
	
	
	

}
