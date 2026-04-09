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
public class offline {
	@Id
	private int sno;
	@Column(nullable=false)
	private String coursename;
	@Column(nullable=false)
	private String date;
	@Column(nullable=false)
	private String time;
	@Column(nullable=false)
	private String facultyname;

}
