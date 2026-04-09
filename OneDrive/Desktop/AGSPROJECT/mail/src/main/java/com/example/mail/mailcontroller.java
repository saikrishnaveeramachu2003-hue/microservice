package com.example.mail;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@CrossOrigin(
    origins = {"http://localhost:5173", "http://localhost:5174","http://localhost:3000"},
    allowCredentials = "true"
)
@RequestMapping("/mail")
public class mailcontroller {

    private final mailservies mailservies;

    
    @PostMapping
    public ResponseEntity<?> createmail(@RequestBody mail mail) {

        try {
            mail savedMail = mailservies.createmail(mail);
            return new ResponseEntity<>(savedMail, HttpStatus.CREATED);

        } catch (Exception e) {
            return ResponseEntity
                    .badRequest()
                    .body(e.getMessage());
        }
    }

   
    @GetMapping
    public ResponseEntity<List<mail>> getmail() {
        return ResponseEntity.ok(mailservies.getmail());
    }

  
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {

        try {
            return ResponseEntity.ok(mailservies.delete(id));
        } catch (Exception e) {
            return ResponseEntity
                    .badRequest()
                    .body("Delete failed");
        }
    }
    @PutMapping("/join/{id}")
    public String markAsJoined(@PathVariable Long id) {
    	mailservies.markJoined(id);
        return "Updated";
    }
}
