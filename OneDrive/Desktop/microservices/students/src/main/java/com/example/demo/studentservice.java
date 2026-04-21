package com.example.demo;

import java.util.List;

public interface studentservice {
	student create (student student);
	List<studentdto> getall();
	student update (student student);
	void delete(int sid);
	studentdto getbyid(int sid);
}
