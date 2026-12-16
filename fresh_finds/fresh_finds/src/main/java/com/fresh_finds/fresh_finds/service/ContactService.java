package com.fresh_finds.fresh_finds.service;

import com.fresh_finds.fresh_finds.controller.request.ContactMessageRequest;
import com.fresh_finds.fresh_finds.controller.response.MessageResponse;

public interface ContactService {
    MessageResponse sendMessage(ContactMessageRequest request);
}
