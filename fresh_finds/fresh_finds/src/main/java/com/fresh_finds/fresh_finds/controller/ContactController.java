package com.fresh_finds.fresh_finds.controller;

import com.fresh_finds.fresh_finds.controller.request.ContactMessageRequest;
import com.fresh_finds.fresh_finds.service.ContactService;
import com.fresh_finds.fresh_finds.utils.ApiResponse;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/fresh-finds/api/v1/contact")
public class ContactController {

    private final ContactService contactService;

    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    @PostMapping
    public ApiResponse sendMessage(@Valid @RequestBody ContactMessageRequest request) {
        return ApiResponse.buildSuccessResponse(contactService.sendMessage(request));
    }
}
