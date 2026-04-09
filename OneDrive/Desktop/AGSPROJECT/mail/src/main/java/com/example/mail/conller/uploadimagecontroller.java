package com.example.mail.conller;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.example.mail.Model.uploadimage;
import com.example.mail.service.uploadimageservies;

@RestController
@RequestMapping("/image")
@CrossOrigin(origins = "*")
public class uploadimagecontroller {

    @Autowired
    private uploadimageservies service;

    // ✅ Works in Docker (/app/uploads) and local (relative path fallback)
    private final String FOLDER_PATH = "/app/uploads/";

    // ------------------------------------------------------
    // 1. CREATE (JSON)
    // ------------------------------------------------------
    @PostMapping
    public uploadimage create(@RequestBody uploadimage image) {
        return service.createimage(image);
    }

    // ------------------------------------------------------
    // 2. GET ALL
    // ------------------------------------------------------
    @GetMapping
    public List<uploadimage> getAll() {
        return service.getall();
    }

    // ------------------------------------------------------
    // 3. GET BY ID
    // ------------------------------------------------------
    @GetMapping("/{id}")
    public uploadimage getById(@PathVariable int id) {
        return service.getbyid(id);
    }

    // ------------------------------------------------------
    // 4. UPDATE
    // ------------------------------------------------------
    @PutMapping("/{id}")
    public uploadimage update(@PathVariable int id, @RequestBody uploadimage image) {
        image.setId(id);
        return service.updateimage(image);
    }

    // ------------------------------------------------------
    // 5. DELETE
    // ------------------------------------------------------
    @DeleteMapping("/{id}")
    public String delete(@PathVariable int id) {
        service.deleteimage(id);
        return "Deleted Successfully: " + id;
    }

    // ------------------------------------------------------
    // 6. UPLOAD FILE (FIXED)
    // ------------------------------------------------------
    @PostMapping("/upload-file")
    public uploadimage uploadFile(@RequestParam("file") MultipartFile file) {
        try {
            // ✅ Create directory if not exists
            Path uploadPath = Paths.get(FOLDER_PATH);
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            // ✅ Unique filename
            String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();

            // ✅ Resolve full path
            Path filePath = uploadPath.resolve(fileName);

            // ✅ Save file
            Files.write(filePath, file.getBytes());

            // ✅ Save in DB
            uploadimage img = new uploadimage();
            img.setImagename(fileName);

            return service.createimage(img);

        } catch (Exception e) {
            e.printStackTrace();
            throw new RuntimeException("Upload failed: " + e.getMessage());
        }
    }

    // ------------------------------------------------------
    // 7. VIEW IMAGE
    // ------------------------------------------------------
    @GetMapping("/view/{fileName}")
    public ResponseEntity<Resource> viewImage(@PathVariable String fileName) {
        try {
            Path path = Paths.get(FOLDER_PATH).resolve(fileName);
            Resource resource = new UrlResource(path.toUri());

            if (!resource.exists()) {
                return ResponseEntity.notFound().build();
            }

            String contentType = Files.probeContentType(path);
            if (contentType == null) {
                contentType = "application/octet-stream";
            }

            return ResponseEntity.ok()
                    .contentType(MediaType.parseMediaType(contentType))
                    .body(resource);

        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
}