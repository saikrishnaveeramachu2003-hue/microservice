package com.example.mail.conller;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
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
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.mail.Model.Slide;
import com.example.mail.implementation.SlideServies;

import lombok.AllArgsConstructor;

@RestController
@AllArgsConstructor
@CrossOrigin(origins = {"http://localhost:5173","http://localhost:5174"})
@RequestMapping("/slider")
public class SlideController {

    @Autowired
    private SlideServies slideServies;

    public static String uploadDirectory = System.getProperty("user.dir") + "/src/main/image";

    // ------------------ POST (Upload Image) ------------------
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Slide> uploadImage(@RequestParam("image") MultipartFile file) throws IOException {

        Files.createDirectories(Paths.get(uploadDirectory));

        String fileName = file.getOriginalFilename();
        Path filePath = Paths.get(uploadDirectory, fileName);
        Files.write(filePath, file.getBytes());

        Slide slide = new Slide();
        slide.setImage(fileName);

        Slide saved = slideServies.createSlide(slide);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // ------------------ GET ALL ------------------
    @GetMapping
    public ResponseEntity<List<Slide>> getAllSlides() {
        List<Slide> slides = slideServies.getallSlide();
        return new ResponseEntity<>(slides, HttpStatus.OK);
    }

    // ------------------ GET BY ID ------------------
    @GetMapping("/{id}")
    public ResponseEntity<Slide> getSlideById(@PathVariable Long id) {
        Slide found = slideServies.getbyid(id).orElse(null);
        return new ResponseEntity<>(found, HttpStatus.OK);
    }

    // ------------------ GET IMAGE FILE (Frontend Access) ------------------
    @GetMapping(value = "/image/{imageName}", produces = MediaType.IMAGE_JPEG_VALUE)
    public ResponseEntity<byte[]> getImage(@PathVariable String imageName) throws IOException {

        Path path = Paths.get(uploadDirectory, imageName);

        if (!Files.exists(path)) {
            return ResponseEntity.notFound().build();
        }

        byte[] imageData = Files.readAllBytes(path);
        return ResponseEntity.ok().contentType(MediaType.IMAGE_JPEG).body(imageData);
    }

    // ------------------ PUT (Update Image Only) ------------------
    @PutMapping(value = "/{id}/image", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<Slide> updateImage(
            @PathVariable Long id,
            @RequestParam("image") MultipartFile file) throws IOException {

        Slide slide = slideServies.getbyid(id).orElse(null);

        if (slide == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(null);
        }

        Files.createDirectories(Paths.get(uploadDirectory));

        String fileName = file.getOriginalFilename();
        Path filePath = Paths.get(uploadDirectory, fileName);
        Files.write(filePath, file.getBytes());

        slide.setImage(fileName);
        Slide updated = slideServies.updateSlide(slide);

        return new ResponseEntity<>(updated, HttpStatus.OK);
    }

    // ------------------ DELETE ------------------
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteSlide(@PathVariable Long id) {
        slideServies.deleteSlide(id);
        return new ResponseEntity<>("Deleted successfully", HttpStatus.OK);
    }
}
