package com.example.mail.service;

import java.util.List;

import com.example.mail.Model.uploadimage;

public interface uploadimageservies {
	uploadimage createimage(uploadimage image);
	List<uploadimage> getall();
	uploadimage updateimage(uploadimage image);
	void deleteimage(int id);
	uploadimage getbyid(int id);

}
