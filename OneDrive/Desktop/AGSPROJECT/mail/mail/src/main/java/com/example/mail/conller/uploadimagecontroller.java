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
@CrossOrigin(origins = {"http://localhost:5173","http://localhost:5174"})
public class uploadimagecontroller {

    @Autowired
    private uploadimageservies service;

    private final String FOLDER_PATH = "C:/Uploads/";

    // ------------------------------------------------------
    // 1. CREATE (using JSON)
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
    // 4. UPDATE (using JSON)
    // ------------------------------------------------------
    @PutMapping("/{id}")
    public uploadimage update(@PathVariable int id,@RequestBody uploadimage image) {
    	 image.setId(id);
        return service.updateimage(image);
    }

    // ------------------------------------------------------
    // 5. DELETE BY ID
    // ------------------------------------------------------
    @DeleteMapping("{id}")
    public String delete(@PathVariable int id) {
        service.deleteimage(id);
        return "Deleted Successfully: " + id;
    }

    // ------------------------------------------------------
    // 6. UPLOAD FILE → Save to folder + save filename in DB
    // ------------------------------------------------------
    @PostMapping("/upload-file")
    public uploadimage uploadFile(@RequestParam("file") MultipartFile file) {
        try {
            // Create unique filename
            String fileName = System.currentTimeMillis() + "_" + file.getOriginalFilename();
            Path filePath = Paths.get(FOLDER_PATH + fileName);

            // Save image to folder
            Files.write(filePath, file.getBytes());

            // Save filename to DB
            uploadimage img = new uploadimage();
            img.setImagename(fileName);

            return service.createimage(img);

        } catch (Exception e) {
        	  e.printStackTrace();
            throw new RuntimeException("Upload failed: " + e.getMessage());
        }
    }

    // ------------------------------------------------------
    // 7. VIEW IMAGE IN BROWSER (React uses this)
    // ------------------------------------------------------
    @GetMapping("/view/{fileName}")
    public ResponseEntity<Resource> viewImage(@PathVariable String fileName) {
        try {
            Path path = Paths.get(FOLDER_PATH + fileName);
            Resource resource = new UrlResource(path.toUri());

            String type = Files.probeContentType(path);

            return ResponseEntity.ok()
                    .contentType(MediaType.parseMediaType(type))
                    .body(resource);

        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
}
