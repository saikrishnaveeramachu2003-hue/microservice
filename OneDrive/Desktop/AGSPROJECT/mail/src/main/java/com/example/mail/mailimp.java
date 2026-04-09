package com.example.mail;

import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.mail.Model.offline;
import com.example.mail.repository.offlinerepository;

import lombok.AllArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import java.util.Locale;

@Slf4j
@Service
@AllArgsConstructor
public class mailimp implements mailservies {
	@Autowired
    private final maili mailRepository;
	@Autowired
	private final offlinerepository offlineRepo;
	@Autowired
	private final emailsender emailServies;
    @Override
    public mail createmail(mail mail) {

        if (mail.getBatch() == null || mail.getBatch().trim().isEmpty()) {
            throw new RuntimeException("Batch is required");
        }

        mail savedMail = mailRepository.save(mail);

        try {

            log.info("Requested Course: {}", savedMail.getCourse());
            log.info("Requested Batch: {}", savedMail.getBatch());

           
            List<offline> courses =
                    offlineRepo.findByCourseNameIgnoreCase(
                            savedMail.getCourse().trim());

            if (courses.isEmpty()) {
                throw new RuntimeException("Course not found");
            }

            offline selectedCourse;

            
            offline selectedCourse1;

            if (courses.size() == 1) {

                selectedCourse1 = courses.get(0);

            } else {

                selectedCourse1 =
                        findByBatchTimeRange(savedMail.getBatch(), courses);

                
                if (selectedCourse1 == null) {
                    selectedCourse1 = courses.get(0);
                }
            }


            
            LocalTime courseTime =
                    convertToLocalTime(selectedCourse1.getTime());

            DateTimeFormatter formatter =
                    DateTimeFormatter.ofPattern("hh:mm a");

            String formattedTime = courseTime.format(formatter);

            // 5️⃣ Create DTO
            configructionclass dto = new configructionclass(
                    savedMail.getName(),
                    savedMail.getCourse(),
                    selectedCourse1.getDate(),
                    formattedTime,
                    selectedCourse1.getFacultyname(),
                    savedMail.getNumber(),
                    savedMail.getEmail()
            );

            
            sendConfirmationEmail(dto);

        } catch (Exception e) {
            log.error("Mail sending failed", e);
            throw new RuntimeException(e.getMessage());
        }

        return savedMail;
    }


    private offline findByBatchTimeRange(String requestedBatch,
            List<offline> courses) {

LocalTime startTime;
LocalTime endTime;

switch (requestedBatch.toLowerCase().trim()) {

case "morning" -> {
startTime = LocalTime.of(8, 0);
endTime = LocalTime.of(11, 0);
}

case "afternoon" -> {
startTime = LocalTime.of(12, 0);
endTime = LocalTime.of(15, 0);
}

case "evening" -> {
startTime = LocalTime.of(16, 0);
endTime = LocalTime.of(19, 0);
}

case "night" -> {
startTime = LocalTime.of(20, 0);
endTime = LocalTime.of(23, 59);
}

default -> throw new RuntimeException("Invalid batch selected");
}

offline nearestCourse = null;
long smallestDifference = Long.MAX_VALUE;

for (offline course : courses) {

if (course.getTime() == null || course.getTime().isBlank())
continue;

try {

LocalTime courseTime = convertToLocalTime(course.getTime());


if (!courseTime.isBefore(startTime)
&& !courseTime.isAfter(endTime)) {

return course;
}


long difference =
Math.abs(courseTime.toSecondOfDay()
   - startTime.toSecondOfDay());

if (difference < smallestDifference) {
smallestDifference = difference;
nearestCourse = course;
}

} catch (Exception ignored) {}
}


return nearestCourse;
}




    

    private LocalTime convertToLocalTime(String timeStr) {

        timeStr = timeStr.trim().toUpperCase();

        DateTimeFormatter formatter =
                DateTimeFormatter.ofPattern("h:mm a", Locale.ENGLISH);

        return LocalTime.parse(timeStr, formatter);
    }



   
    @Override
    public void sendConfirmationEmail(configructionclass dto) {

        try {
            emailServies.sendConfirmationEmail(dto);
            log.info("Email sent successfully to {}", dto.getEmail());

        } catch (Exception e) {
            log.error("Email sending error", e);
            throw new RuntimeException("Email sending failed");
        }
    }

    
    @Override
    public List<mail> getmail() {
        return mailRepository.findAll();
    }

    
    @Override
    public String delete(Long id) {
        mailRepository.deleteById(id);
        return "Deleted Successfully";
    }
    public void markJoined(Long id) {
        mail e = mailRepository.findById(id).orElseThrow();
        e.setJoined(true);
        mailRepository.save(e);
    }
}
