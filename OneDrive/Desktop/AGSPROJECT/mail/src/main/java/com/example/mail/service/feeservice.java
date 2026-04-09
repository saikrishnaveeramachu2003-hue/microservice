package com.example.mail.service;



import java.util.List;

import org.springframework.scheduling.annotation.Scheduled;

import com.example.mail.Model.Students;
import com.example.mail.Model.feepayment;

public interface feeservice {

    Students searchStudent(String keyword);

    feepayment savePayment(String keyword,
                           Double amount,
                           String paymentMethod,
                           String transactionId,
                           String remarks);
    List<feepayment> getPaymentHistory(
    	    String fromDate,
    	    String toDate,
    	    Double minAmount,
    	    Double maxAmount,
    	    String keyword
    	);

	List<Students> getPendingStudents();
	void sendReminder(String email, String name, Double balance);
	@Scheduled(cron = "0 0 10 * * MON")
	public void sendWeeklySmartReminder();

	Double getTotalPaid(String regNo);

	Double getMonthlyCollection(String month);

	
}
