package com.example.mail;



import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name="mail")

public class mail {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
	@Column(nullable=false)
	private String name;
	 @Column(nullable = false)
	private String course;
	 @Column(nullable=false)
	 private String batch;
	@Column(nullable=false)
	private String email;
	@Column(nullable=false)
	private String number;
	@Column(name = "joined")
	private Boolean joined = false;
}

