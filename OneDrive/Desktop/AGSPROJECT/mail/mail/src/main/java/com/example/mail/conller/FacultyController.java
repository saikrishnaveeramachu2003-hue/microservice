package com.example.mail.conller;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.mail.Model.Faculty;

import lombok.AllArgsConstructor;

@RestController
@AllArgsConstructor
@RequestMapping("/faculty")
@CrossOrigin(origins = {"http://localhost:5173","http://localhost:5174"})
public class FacultyController {

	com.example.mail.implementation.FacultyServies servies;

    public static final String uploadDirectory =
            System.getProperty("user.dir") + "/src/main/image";

    // ---------------- POST (WITH IMAGE UPLOAD) -------------------
    @PostMapping
    public ResponseEntity<Faculty> createFaculty(
            @RequestParam("name") String name,
            @RequestParam("role") String role,
            @RequestParam("image") MultipartFile image
    ) throws IOException {

        String filename = image.getOriginalFilename();
        Path filePath = Paths.get(uploadDirectory, filename);
        Files.write(filePath, image.getBytes());

        Faculty p = new Faculty();
       
        p.setName(name);
        p.setRole(role);
        p.setImage(filename);
        Faculty saved = servies.createFaculty(p);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    // ---------------- GET ALL -------------------
    @GetMapping
    public ResponseEntity<List<Faculty>> getAll() {
        return ResponseEntity.ok(servies.getallFaculty());
    }

    // ---------------- GET BY ID -------------------
    @GetMapping("/{id}")
    public ResponseEntity<Faculty> getById(@PathVariable Long id) {
        return ResponseEntity.ok(servies.getbyidFaculty(id));
    }

    // ---------------- DELETE -------------------
    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        servies.deleteFaculty(id);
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
    public ResponseEntity<Faculty> updatePlacement(
            @PathVariable Long id,
            @RequestParam("name") String name,
            @RequestParam("role") String role,
            @RequestParam(value = "image", required = false) MultipartFile image
    ) throws IOException {

        Faculty p = servies.getbyidFaculty(id);
        
        p.setName(name);
        p.setRole(role);

        if (image != null && !image.isEmpty()) {
            String filename = image.getOriginalFilename();
            Path filePath = Paths.get(uploadDirectory, filename);
            Files.write(filePath, image.getBytes());
            p.setImage(filename);
        }

        return ResponseEntity.ok(servies.updateFaculty(p));
    }
}
