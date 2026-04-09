package com.example.mail.implementation;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.mail.Model.Students;
import com.example.mail.Model.feepayment;
import com.example.mail.repository.Studentsrepo;
import com.example.mail.repository.feerepo;
import com.example.mail.service.feeservice;

@Service
public class FeeServiceImpl implements feeservice {

    @Autowired
    private Studentsrepo studentsrepo;

    @Autowired
    private feerepo feerepository;

    @Autowired
    private emailservices emailservice;

    @Override
    public Students searchStudent(String keyword) {

        return studentsrepo.findByRegNo(keyword)
                .or(() -> studentsrepo.findByEmail(keyword))
                .or(() -> studentsrepo.findByNumber(keyword))
                .orElseThrow(() -> new RuntimeException("Student not found"));
    }
 
    @Override
    
    public feepayment savePayment(String keyword,
                                  Double amount,
                                  String paymentMethod,
                                  String transactionId,
                                  String remarks) {

        Students student = searchStudent(keyword);

        feepayment payment = new feepayment();

        payment.setStudent(student);
        payment.setAmountPaid(amount);
        payment.setPaymentMethod(paymentMethod);
        payment.setTransactionId(transactionId);
        payment.setPaymentDate(LocalDate.now());
        payment.setRemarks(remarks);

        feepayment savedPayment = feerepository.save(payment);

        // Calculate total paid
        Double totalPaid = feerepository.getTotalPaid(student.getRegNo());

        if (totalPaid == null) {
            totalPaid = 0.0;
        }

        // Calculate balance
        Double balance = student.getTotalFees() - totalPaid;

        // 🔴 UPDATE STUDENT TABLE
        student.setPaidFee(totalPaid);
        student.setBalanceFee(balance);
        studentsrepo.save(student);

        // Send email
        emailservice.sendFeeReceipt(
                student.getEmail(),
                student.getName(),
                student.getCourse(),
                student.getRegNo(),
                student.getTotalFees(),
                totalPaid,
                balance,
                amount
        );

        return savedPayment;
    }
    
    @Override
    public List<feepayment> getPaymentHistory(
            String fromDate,
            String toDate,
            Double minAmount,
            Double maxAmount,
            String keyword
    ) {

        List<feepayment> payments = feerepository.findAll();

        return payments.stream()

                /* 📅 DATE FILTER */
                .filter(p -> {
                    if (fromDate != null && toDate != null) {
                        LocalDate from = LocalDate.parse(fromDate);
                        LocalDate to = LocalDate.parse(toDate);
                        return !p.getPaymentDate().isBefore(from) &&
                               !p.getPaymentDate().isAfter(to);
                    }
                    return true;
                })

                /* 💵 AMOUNT FILTER */
                .filter(p -> {
                    if (minAmount != null && maxAmount != null) {
                        return p.getAmountPaid() >= minAmount &&
                               p.getAmountPaid() <= maxAmount;
                    }
                    return true;
                })

                /* 🔍 SEARCH FILTER */
                .filter(p -> {
                    if (keyword != null && !keyword.isEmpty()) {

                        String key = keyword.toLowerCase();

                        return p.getStudent().getRegNo().toLowerCase().contains(key) ||
                               p.getStudent().getName().toLowerCase().contains(key);
                    }
                    return true;
                })

                /* 🔽 SORT LATEST FIRST */
                .sorted((a, b) ->
                        b.getPaymentDate().compareTo(a.getPaymentDate())
                )

                .collect(Collectors.toList());
}
    @Override
    public List<Students> getPendingStudents() {
        return studentsrepo.findAll()
                .stream()
                .filter(s -> s.getBalanceFee() != null && s.getBalanceFee() > 0)
                .toList();
    }
    @Override
    public void sendReminder(String email, String name, Double balance) {
        emailservice.sendReminder(email, name, balance);
    }
    @Override
    public void sendWeeklySmartReminder() {

        List<Students> students = studentsrepo.findAll();

        for (Students s : students) {

            Double balance = s.getBalanceFee() != null ? s.getBalanceFee() : 0;

            if (balance > 0 && s.getEmail() != null && !s.getEmail().isEmpty()) {

                List<feepayment> payments =
                    feerepository.findByStudentRegNoOrderByPaymentDateDesc(s.getRegNo());

                boolean shouldSend = false;

                if (payments.isEmpty()) {
                    // ❌ never paid
                    shouldSend = true;
                } else {
                    LocalDate lastDate = payments.get(0).getPaymentDate();

                    if (lastDate != null &&
                        lastDate.isBefore(LocalDate.now().minusDays(7))) {
                        shouldSend = true;
                    }
                }

                if (shouldSend) {
                    emailservice.sendReminder(
                        s.getEmail(),
                        s.getName(),
                        balance
                    );

                    System.out.println("Reminder sent to: " + s.getRegNo());
                }
            }
        }
    }
    public Double getTotalPaid(String regNo) {
        return feerepository.getTotalPaid(regNo); // uses COALESCE(SUM...)
    }
    @Override
    public Double getMonthlyCollection(String month) {

        // ✅ CORRECT string concatenation
        LocalDate start = LocalDate.parse(month + "-01");

        LocalDate end = start.withDayOfMonth(start.lengthOfMonth());

        return feerepository.getMonthlyCollection(start, end);
    }
    }