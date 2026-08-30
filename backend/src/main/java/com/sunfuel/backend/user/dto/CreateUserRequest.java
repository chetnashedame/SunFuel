package com.sunfuel.backend.user.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreateUserRequest(

    @NotBlank
    @Email
    @Size(max = 255)
    String email,

    @Size(max = 100)
    String displayName,

    @Size(max = 30)
    String phone
) {
}