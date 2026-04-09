package com.example.mail.conller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.example.mail.Model.Students;
import com.example.mail.Model.feepayment;
import com.example.mail.service.feeservice;

@CrossOrigin(origins = "*") 

@RestController
@RequestMapping("/fee")
public class feecontroller {

    @Autowired
    private feeservice feeService;

    /* 🔍 SEARCH STUDENT */
    @GetMapping("/search")
    public Students searchStudent(@RequestParam String keyword) {
        return feeService.searchStudent(keyword);
    }

    /* 💰 PAY FEE */
    @PostMapping("/pay")
    public feepayment payFee(
            @RequestParam String keyword,
            @RequestParam Double amount,
            @RequestParam String paymentMethod,
            @RequestParam String transactionId,
            @RequestParam String remarks) {

        return feeService.savePayment(
                keyword, amount, paymentMethod, transactionId, remarks
        );
    }

    /* 📊 PAYMENT HISTORY */
    @GetMapping("/history")
    public List<feepayment> getPaymentHistory(
            @RequestParam(required = false) String fromDate,
            @RequestParam(required = false) String toDate,
            @RequestParam(required = false) Double minAmount,
            @RequestParam(required = false) Double maxAmount,
            @RequestParam(required = false) String keyword
    ) {
        return feeService.getPaymentHistory(
                fromDate, toDate, minAmount, maxAmount, keyword
        );
    }

    /* ❌ PENDING STUDENTS */
    @GetMapping("/pending")
    public List<Students> getPendingStudents() {
        return feeService.getPendingStudents();
    }

    /* 📩 SEND REMINDER */
    @PostMapping("/reminder")
    public String sendReminder(@RequestBody Map<String, Object> data) {

        try {

            String email = (String) data.get("email");
            String name = (String) data.get("name");

            Double balance = 0.0;
            if (data.get("balance") != null) {
                balance = Double.valueOf(data.get("balance").toString());
            }

            feeService.sendReminder(email, name, balance);

            return "Reminder sent successfully";

        } catch (Exception e) {
            e.printStackTrace();
            return "Failed to send reminder";
        }
    }
    @PostMapping("/reminder/weekly")
    public String triggerWeeklyReminder() {

        feeService.sendWeeklySmartReminder();

        return "Weekly smart reminder sent";
    }
    @GetMapping("/total/{regNo}")
    public Double getTotalPaid(@PathVariable String regNo) {
        return feeService.getTotalPaid(regNo);
    }
    @GetMapping("/total/month/{month}")
    public Double getMonthlyCollection(@PathVariable String month) {
        return feeService.getMonthlyCollection(month);
    }
   
}