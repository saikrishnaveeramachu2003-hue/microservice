package com.example.demo;


import java.util.List;
public interface  Feeservice {
    Fee create (Fee fee);
    List <Fee> getall();
    Fee update (Fee fee);
    void delete (int id);
	Fee getbyid(int id);
}
