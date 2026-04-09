package com.example.mail;

import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Service
@RequiredArgsConstructor
@Slf4j
public class emailsender {

    private final JavaMailSender mailSender;

    private static final String FROM_EMAIL = "saikrishnaveeramachu2003@gmail.com";
    private static final String ADMIN_EMAIL ="saikrishnaveeramachu2003@gmail.com";

    @Async

	public void sendConfirmationEmail(configructionclass dto) {

        try {
            sendUserConfirmation(dto);
            sendAdminNotification(dto);
        } catch (Exception e) {
            log.error("Email sending failed: {}", e.getMessage());
            throw new RuntimeException("Email sending failed", e);
        }
    }

    private void sendUserConfirmation(configructionclass dto) throws Exception {

        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true);

        helper.setFrom(FROM_EMAIL);
        helper.setTo(dto.getEmail());
        helper.setSubject("Enquiry Received - SSSIT Training");

        String userHtmlContent = """
            <div style="font-family: Arial, sans-serif; font-size:14px; color:#333;">
                
                <p>Dear %s,</p>

                <p>
                    Thank you for contacting <strong>SSSIT Training & Development</strong>.
                    Your enquiry has been received successfully.
                </p>

                <p>Below are the details submitted by you:</p>

                <table style="border-collapse: collapse; margin-top:10px;">
                    <tr><td style="padding:6px;font-weight:bold;">Name:</td><td>%s</td></tr>
                    <tr><td style="padding:6px;font-weight:bold;">Course:</td><td>%s</td></tr>
                    <tr><td style="padding:6px;font-weight:bold;">Preferred Date:</td><td>%s</td></tr>
                    <tr><td style="padding:6px;font-weight:bold;">Preferred Time:</td><td>%s</td></tr>
                    <tr><td style="padding:6px;font-weight:bold;">Faculty:</td><td>%s</td></tr>
                    <tr><td style="padding:6px;font-weight:bold;">Contact Number:</td><td>%s</td></tr>
                </table>

                <p style="margin-top:15px;">
                    Our team will contact you shortly.
                </p>

                <p>
                    Regards,<br>
                    <strong>SSSIT Training & Development Team</strong>
                </p>

                <hr/>
                <p style="font-size:12px;color:gray;">
                    This is an automated email. Please do not reply.
                </p>

            </div>
            """.formatted(
                dto.getName(),
                dto.getName(),
                dto.getCourse(),
                dto.getDate(),
                dto.getTime(),
                dto.getFacultyname(),
                dto.getNumber()
            );

        helper.setText(userHtmlContent, true);
        mailSender.send(message);

        log.info("User confirmation email sent to {}", dto.getEmail());
    }

    private void sendAdminNotification(configructionclass dto) throws Exception {

        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(message, true);
        helper.setFrom(FROM_EMAIL);
        helper.setTo(ADMIN_EMAIL);
        helper.setSubject("New Enquiry Notification - SSSIT");

        String timestamp = LocalDateTime.now()
                .format(DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm:ss"));

        String adminHtmlContent = """
            <div style="font-family: Arial, sans-serif; font-size:14px; color:#333;">
                
                <h3>New Enquiry Received</h3>

                <p><strong>Received On:</strong> %s</p>

                <table style="border-collapse: collapse; border:1px solid #ccc;">
                    <tr>
                        <td style="padding:8px;border:1px solid #ccc;font-weight:bold;">Name</td>
                        <td style="padding:8px;border:1px solid #ccc;">%s</td>
                    </tr>
                    <tr>
                        <td style="padding:8px;border:1px solid #ccc;font-weight:bold;">Email</td>
                        <td style="padding:8px;border:1px solid #ccc;">%s</td>
                    </tr>
                    <tr>
                        <td style="padding:8px;border:1px solid #ccc;font-weight:bold;">Course</td>
                        <td style="padding:8px;border:1px solid #ccc;">%s</td>
                    </tr>
                    <tr>
                        <td style="padding:8px;border:1px solid #ccc;font-weight:bold;">Preferred Date</td>
                        <td style="padding:8px;border:1px solid #ccc;">%s</td>
                    </tr>
                    <tr>
                        <td style="padding:8px;border:1px solid #ccc;font-weight:bold;">Preferred Time</td>
                        <td style="padding:8px;border:1px solid #ccc;">%s</td>
                    </tr>
                    <tr>
                        <td style="padding:8px;border:1px solid #ccc;font-weight:bold;">Faculty</td>
                        <td style="padding:8px;border:1px solid #ccc;">%s</td>
                    </tr>
                    <tr>
                        <td style="padding:8px;border:1px solid #ccc;font-weight:bold;">Contact Number</td>
                        <td style="padding:8px;border:1px solid #ccc;">%s</td>
                    </tr>
                </table>

                <p style="margin-top:15px;">
                    Please follow up with the candidate.
                </p>

                <hr/>
                <p style="font-size:12px;color:gray;">
                    System Generated Email - Enquiry Module
                </p>

            </div>
            """.formatted(
                timestamp,
                dto.getName(),
                dto.getEmail(),
                dto.getCourse(),
                dto.getDate(),
                dto.getTime(),
                dto.getFacultyname(),
                dto.getNumber()
            );

        helper.setText(adminHtmlContent, true);
        mailSender.send(message);

        log.info("Admin notification email sent.");
    }

	public void send(SimpleMailMessage message) {
		// TODO Auto-generated method stub
		
	}

	
}
