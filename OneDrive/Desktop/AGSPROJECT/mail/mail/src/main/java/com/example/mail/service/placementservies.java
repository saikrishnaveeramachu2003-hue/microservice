package com.example.mail.service;

import java.util.List;

import com.example.mail.Model.placement;

public interface placementservies {
	placement createplacement(placement placement);
	List <placement>getall();
	placement updateplacement(placement placement);
	void deleteplacement(Long rid);
	placement getbyrid(Long rid);

}
