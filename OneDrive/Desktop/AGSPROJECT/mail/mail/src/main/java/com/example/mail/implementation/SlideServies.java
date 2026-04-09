package com.example.mail.implementation;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.mail.Model.Slide;
import com.example.mail.repository.SlideRepository;

import lombok.AllArgsConstructor;
@Service
@AllArgsConstructor
public class SlideServies {
	@Autowired
    private SlideRepository slideRepository;

    public Slide createSlide(Slide slide) {
        return slideRepository.save(slide);
    }

    
    public List<Slide> getallSlide() {
        return slideRepository.findAll();
    }

   
    public Slide updateSlide(Slide slide) {
        Slide existing = slideRepository.findById(slide.getId()).get();
        existing.setImage(slide.getImage());

        return slideRepository.save(existing);
    }

    
    public void deleteSlide(Long slideid) {
    	slideRepository.deleteById(slideid);
    }

    public Optional<Slide> getbyid(Long slideid) {
        return slideRepository.findById(slideid);
    }
}
