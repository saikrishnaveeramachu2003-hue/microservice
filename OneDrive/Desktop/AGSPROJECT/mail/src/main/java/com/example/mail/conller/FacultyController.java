package com.example.mail.conller;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.example.mail.Model.Faculty;
import com.example.mail.implementation.FacultyServies;

import lombok.AllArgsConstructor;

@RestController
@AllArgsConstructor
@RequestMapping("/faculty")
@CrossOrigin(origins = "*")
public class FacultyController {

    private FacultyServies servies;

    // ✅ IMPORTANT: Use production-safe folder
    public static final String uploadDirectory =
            System.getProperty("user.dir") + "/uploads/";

    // ---------------- CREATE (WITH IMAGE UPLOAD) -------------------
    @PostMapping
    public ResponseEntity<Faculty> createFaculty(
            @RequestParam("name") String name,
            @RequestParam("role") String role,
            @RequestParam("image") MultipartFile image
    ) throws IOException {

        // Create folder if not exists
        Path uploadPath = Paths.get(uploadDirectory);
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }

        // Save file
        String filename = image.getOriginalFilename();
        Path filePath = uploadPath.resolve(filename);
        Files.write(filePath, image.getBytes());

        // Save data
        Faculty faculty = new Faculty();
        faculty.setName(name);
        faculty.setRole(role);
        faculty.setImage(filename);

        Faculty saved = servies.createFaculty(faculty);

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

    // ---------------- GET IMAGE -------------------
    @GetMapping("/image/{name}")
    public ResponseEntity<byte[]> getImage(@PathVariable String name) throws IOException {

        Path path = Paths.get(uploadDirectory, name);

        if (!Files.exists(path)) {
            return ResponseEntity.notFound().build();
        }

        byte[] imageData = Files.readAllBytes(path);

        // Detect actual content type (jpg/png/etc)
        String contentType = Files.probeContentType(path);

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(contentType))
                .body(imageData);
    }

    // ---------------- UPDATE -------------------
    @PutMapping("/{id}")
    public ResponseEntity<Faculty> updateFaculty(
            @PathVariable Long id,
            @RequestParam("name") String name,
            @RequestParam("role") String role,
            @RequestParam(value = "image", required = false) MultipartFile image
    ) throws IOException {

        Faculty faculty = servies.getbyidFaculty(id);

        faculty.setName(name);
        faculty.setRole(role);

        if (image != null && !image.isEmpty()) {

            Path uploadPath = Paths.get(uploadDirectory);
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            String filename = image.getOriginalFilename();
            Path filePath = uploadPath.resolve(filename);
            Files.write(filePath, image.getBytes());

            faculty.setImage(filename);
        }

        Faculty updated = servies.updateFaculty(faculty);

        return ResponseEntity.ok(updated);
    }
}