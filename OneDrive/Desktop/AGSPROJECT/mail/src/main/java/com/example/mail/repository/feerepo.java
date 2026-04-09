package com.example.mail.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.example.mail.Model.feepayment;

import jakarta.transaction.Transactional;

public interface feerepo extends JpaRepository<feepayment, Integer> {


    @Query("""
        SELECT COALESCE(SUM(f.amountPaid), 0) 
        FROM feepayment f 
        WHERE f.student.regNo = :regNo
    """)
    Double getTotalPaid(@Param("regNo") String regNo);


    // ✅ Get full payment history (latest first)
    List<feepayment> findByStudentRegNoOrderByPaymentDateDesc(String regNo);


    // ✅ Optional: Get payments by date (for reports)
    @Query("""
        SELECT f FROM feepayment f
        WHERE f.student.regNo = :regNo
        AND f.paymentDate BETWEEN :startDate AND :endDate
        ORDER BY f.paymentDate DESC
    """)
    List<feepayment> findPaymentsByDateRange(
        @Param("regNo") String regNo,
        @Param("startDate") java.time.LocalDate startDate,
        @Param("endDate") java.time.LocalDate endDate
    );


    // ✅ Optional: Count total payments (useful for analytics)
    @Query("""
        SELECT COUNT(f) 
        FROM feepayment f 
        WHERE f.student.regNo = :regNo
    """)
    Long countPayments(@Param("regNo") String regNo);
    @Query("""
    	    SELECT COALESCE(SUM(f.amountPaid), 0)
    	    FROM feepayment f
    	    WHERE f.paymentDate BETWEEN :start AND :end
    	""")
    	Double getMonthlyCollection(@Param("start") LocalDate start,
    	                            @Param("end") LocalDate end);


    @Modifying
    @Transactional
    void deleteByStudent_RegNo(String regNo);

}