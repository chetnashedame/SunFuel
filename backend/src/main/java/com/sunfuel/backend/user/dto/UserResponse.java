package com.sunfuel.backend.user.dto;

import com.sunfuel.backend.user.entity.UserStatus;

import java.util.Set;
import java.util.UUID;

public record UserResponse(
    UUID id,
    String email,
    String displayName,
    String phone,
    UserStatus status,
    Set<String> roles
) {
}