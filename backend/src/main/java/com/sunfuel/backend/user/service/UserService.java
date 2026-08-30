package com.sunfuel.backend.user.service;

import com.sunfuel.backend.auth.entity.Role;
import com.sunfuel.backend.auth.entity.RoleName;
import com.sunfuel.backend.auth.repository.RoleRepository;
import com.sunfuel.backend.user.dto.CreateUserRequest;
import com.sunfuel.backend.user.dto.UserResponse;
import com.sunfuel.backend.user.entity.User;
import com.sunfuel.backend.user.entity.UserStatus;
import com.sunfuel.backend.user.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;
import java.util.stream.Collectors;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;

    public UserService(
        UserRepository userRepository,
        RoleRepository roleRepository
    ) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
    }

    @Transactional
    public UserResponse createUser(CreateUserRequest request) {

        if (userRepository.existsByEmailIgnoreCase(request.email())) {
            throw new IllegalArgumentException("A user with this email already exists");
        }

        Role userRole = roleRepository.findByName(RoleName.USER)
            .orElseThrow(() -> new IllegalStateException("USER role not configured"));

        User user = new User();
        user.setEmail(request.email().trim().toLowerCase());
        user.setDisplayName(request.displayName());
        user.setPhone(request.phone());
        user.setStatus(UserStatus.ACTIVE);
        user.getRoles().add(userRole);

        User savedUser = userRepository.save(user);

        return toResponse(savedUser);
    }

    @Transactional(readOnly = true)
    public UserResponse getUser(UUID id) {

        User user = userRepository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("User not found"));

        return toResponse(user);
    }

    private UserResponse toResponse(User user) {

        return new UserResponse(
            user.getId(),
            user.getEmail(),
            user.getDisplayName(),
            user.getPhone(),
            user.getStatus(),
            user.getRoles()
                .stream()
                .map(Role::getName)
                .map(Enum::name)
                .collect(Collectors.toSet())
        );
    }
}