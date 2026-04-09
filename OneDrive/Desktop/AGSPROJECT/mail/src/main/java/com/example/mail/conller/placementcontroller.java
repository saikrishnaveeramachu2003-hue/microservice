package com.example.mail.conller;

import java.io.IOException;
import java.nio.file.*;

import java.util.List;

import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.example.mail.Model.placement;
import com.example.mail.service.placementservies;

import lombok.AllArgsConstructor;

@RestController
@AllArgsConstructor
@RequestMapping("/placement")
@CrossOrigin(origins = "*") 

public class placementcontroller {

    placementservies servies;

    public static final String uploadDirectory =
            System.getProperty("user.dir") + "/src/main/image";

    // ---------------- POST (WITH IMAGE UPLOAD) -------------------
    @PostMapping
    public ResponseEntity<placement> createPlacement(
    		
    		    @RequestParam("rid") Long rid,
            @RequestParam("name") String name,
            @RequestParam("role") String role,
            @RequestParam("company") String company,
            @RequestParam("simage") MultipartFile image
    ) throws IOException {

        String filename = image.getOriginalFilename();
        Path filePath = Paths.get(uploadDirectory, filename);
        Files.write(filePath, image.getBytes());

        placement p = new placement();
        p.setRid(rid);
        p.setName(name);
        p.setRole(role);
        p.setCompany(company);
        p.setSimage(filename);

        placement saved = servies.createplacement(p);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    // ---------------- GET ALL -------------------
    @GetMapping
    public ResponseEntity<List<placement>> getAll() {
        return ResponseEntity.ok(servies.getall());
    }

    // ---------------- GET BY ID -------------------
    @GetMapping("/{id}")
    public ResponseEntity<placement> getById(@PathVariable Long id) {
        return ResponseEntity.ok(servies.getbyId(id));
    }

    // ---------------- DELETE -------------------
    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        servies.deleteplacement(id);
        return ResponseEntity.ok("Deleted Successfully");
    }

    // ---------------- SERVE IMAGE -------------------
    @GetMapping("/image/{name}")
    public ResponseEntity<byte[]> getImage(@PathVariable String name) throws IOException {
        Path path = Paths.get(uploadDirectory, name);
        byte[] imageData = Files.readAllBytes(path);
        return ResponseEntity.ok()
                .contentType(MediaType.IMAGE_JPEG)
                .body(imageData);
    }

    // ---------------- PUT (UPDATE WITH OPTIONAL IMAGE) -------------------
    @PutMapping("/{id}")
    public ResponseEntity<placement> updatePlacement(
            @PathVariable Long id,
            @RequestParam("rid") Long rid,
            @RequestParam("name") String name,
            @RequestParam("role") String role,
            @RequestParam("company") String company,
            @RequestParam(value = "simage", required = false) MultipartFile simage
    ) throws IOException {

        placement p = servies.getbyId(id);
        
        p.setRid(rid);
        p.setName(name);
        p.setRole(role);
        p.setCompany(company);

        if (simage != null && !simage.isEmpty()) {
            String filename = simage.getOriginalFilename();
            Path filePath = Paths.get(uploadDirectory, filename);
            Files.write(filePath, simage.getBytes());
            p.setSimage(filename);
        }

        return ResponseEntity.ok(servies.updateplacement(p));
    }
}
