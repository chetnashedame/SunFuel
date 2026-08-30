package com.sunfuel.backend.auth.dto;

import com.sunfuel.backend.user.entity.UserStatus;

import java.util.Set;
import java.util.UUID;

public record AuthResponse(
    UUID id,
    String email,
    String displayName,
    String phone,
    UserStatus status,
    Set<String> roles
) {
}