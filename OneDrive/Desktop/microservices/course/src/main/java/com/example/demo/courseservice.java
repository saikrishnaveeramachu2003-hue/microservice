package com.example.demo;

import java.util.List;

public interface courseservice {
	course create (course course);
	List<course> getall();
	course update (course course);
	void delete (int sid);
	course getbyid(int sid);

}
