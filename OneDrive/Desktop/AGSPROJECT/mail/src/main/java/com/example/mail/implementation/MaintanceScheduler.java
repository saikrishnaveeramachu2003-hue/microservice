package com.example.mail.implementation;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import com.example.mail.Model.Maintance;

import com.example.mail.repository.Maintancerepo;


@Service
public class MaintanceScheduler {

    @Autowired
    private Maintancerepo templateRepo; // ✅ CORRECT

    @Autowired
    private Maintancerepo repo; // ✅ CORRECT

    @Scheduled(cron = "0 0 1 1 * ?")
    public void autoGenerate() {

        String month = LocalDate.now().toString().substring(0, 7);

        // ✅ prevent duplicate
        if (repo.existsByMonth(month)) {
            System.out.println("Already exists for " + month);
            return;
        }

        List<Maintance> templates = templateRepo.findAll(); // ✅ FIX

        for (Maintance t : templates) {

            Maintance m = new Maintance();
            m.setType(t.getType());
            m.setName(t.getName());
            m.setAmount(t.getAmount());
            m.setMonth(month);

            repo.save(m);
        }

        System.out.println("✅ Monthly expenses created: " + month);
    }
}