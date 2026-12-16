package com.fresh_finds.fresh_finds.service.impl;

import com.fresh_finds.fresh_finds.controller.request.ContactMessageRequest;
import com.fresh_finds.fresh_finds.controller.response.MessageResponse;
import com.fresh_finds.fresh_finds.service.ContactService;
import com.fresh_finds.fresh_finds.utils.EmailService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientException;
import org.springframework.web.server.ResponseStatusException;

import java.time.Duration;
import java.time.Instant;
import java.util.ArrayDeque;
import java.util.Deque;

@Service
public class ContactServiceImpl implements ContactService {

    private static final Logger log = LoggerFactory.getLogger(ContactServiceImpl.class);

    private final EmailService emailService;
    private final Deque<Instant> recentMessages = new ArrayDeque<>();

    @Value("${contact.max-messages-per-day:100}")
    private int maxMessagesPerDay;

    public ContactServiceImpl(EmailService emailService) {
        this.emailService = emailService;
    }

    @Override
    public MessageResponse sendMessage(ContactMessageRequest request) {
        enforceDailyLimit();

        try {
            emailService.sendContactMessage(
                    request.getName(), request.getEmail(), request.getPhone(), request.getMessage());
        } catch (RestClientException ex) {
            log.error("Failed to send contact message email", ex);
            throw new ResponseStatusException(HttpStatus.BAD_GATEWAY,
                    "We couldn't send your message. Please call or email us instead.");
        }

        return new MessageResponse("Your message has been sent. We'll get back to you soon.");
    }

    // This endpoint is public and shares the email quota with signup codes, so spam must not use it up
    private synchronized void enforceDailyLimit() {
        Instant now = Instant.now();
        Instant cutoff = now.minus(Duration.ofDays(1));
        while (!recentMessages.isEmpty() && recentMessages.peekFirst().isBefore(cutoff)) {
            recentMessages.removeFirst();
        }
        if (recentMessages.size() >= maxMessagesPerDay) {
            throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS,
                    "We're receiving too many messages right now. Please call or email us instead.");
        }
        recentMessages.addLast(now);
    }
}
