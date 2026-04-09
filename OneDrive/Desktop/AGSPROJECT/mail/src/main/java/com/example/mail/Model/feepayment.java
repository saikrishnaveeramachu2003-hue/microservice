package com.example.mail.Model;

import java.time.LocalDate;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "fee_payment")
public class feepayment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    @ManyToOne
    @JoinColumn(name = "reg_no", referencedColumnName = "regNo")
    private Students student;   

    private Double amountPaid;

    private String paymentMethod;   

    private String transactionId;

    private LocalDate paymentDate;

    private String remarks;
}