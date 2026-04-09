package com.example.mail.repository;



import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.mail.Model.Maintance;

public interface Maintancerepo extends JpaRepository <Maintance,Integer>{
	 @Query("""
		        SELECT COALESCE(SUM(m.amount), 0)
		        FROM Maintance m
		        WHERE m.month = :month
		    """)
		    Double getTotalExpense(@Param("month") String month);

	 boolean existsByMonth(String month);

}
