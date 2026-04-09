package com.example.mail.service;

import java.util.List;

import com.example.mail.Model.Mycourse;

public interface Mycourseservies {
	Mycourse createmycourse (Mycourse mycourse);
	List<Mycourse>getallcourse();
	Mycourse updatecourse (Mycourse mycourse);
	void deletecourse (Long courdid);
	Mycourse getbyid(Long coursid);

}
