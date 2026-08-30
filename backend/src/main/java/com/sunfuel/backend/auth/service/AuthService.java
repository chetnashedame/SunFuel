package com.sunfuel.backend.auth.service;

import com.sunfuel.backend.common.exception.AuthenticationException;
import com.sunfuel.backend.auth.entity.Session;
import jakarta.servlet.http.HttpServletRequest;
import com.sunfuel.backend.auth.dto.AuthResponse;
import com.sunfuel.backend.auth.dto.LoginRequest;
import com.sunfuel.backend.auth.dto.RegisterRequest;
import com.sunfuel.backend.auth.entity.PasswordCredential;
import com.sunfuel.backend.auth.entity.Role;
import com.sunfuel.backend.auth.entity.RoleName;
import com.sunfuel.backend.auth.entity.Session;
import com.sunfuel.backend.auth.repository.PasswordCredentialRepository;
import com.sunfuel.backend.auth.repository.RoleRepository;
import com.sunfuel.backend.auth.repository.SessionRepository;
import com.sunfuel.backend.common.exception.ConflictException;
import com.sunfuel.backend.user.entity.User;
import com.sunfuel.backend.user.entity.UserStatus;
import com.sunfuel.backend.user.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.time.OffsetDateTime;
import java.util.Base64;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class AuthService {

    private static final int SESSION_TOKEN_BYTES = 32;
    private static final int SESSION_DURATION_DAYS = 30;

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordCredentialRepository passwordCredentialRepository;
    private final SessionRepository sessionRepository;
    private final PasswordEncoder passwordEncoder;
    private final SecureRandom secureRandom;

    public AuthService(
        UserRepository userRepository,
        RoleRepository roleRepository,
        PasswordCredentialRepository passwordCredentialRepository,
        SessionRepository sessionRepository,
        PasswordEncoder passwordEncoder
    ) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordCredentialRepository = passwordCredentialRepository;
        this.sessionRepository = sessionRepository;
        this.passwordEncoder = passwordEncoder;
        this.secureRandom = new SecureRandom();
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {

        String email = normalizeEmail(request.email());

        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new ConflictException(
                "An account with this email already exists"
            );
        }

        Role userRole = roleRepository.findByName(RoleName.USER)
            .orElseThrow(() ->
                new IllegalStateException("USER role is not configured")
            );

        User user = new User();

        user.setEmail(email);
        user.setDisplayName(request.displayName());
        user.setPhone(request.phone());
        user.setStatus(UserStatus.ACTIVE);
        user.getRoles().add(userRole);

        User savedUser = userRepository.save(user);

        PasswordCredential credential = new PasswordCredential();

        credential.setUser(savedUser);
        credential.setPasswordHash(
            passwordEncoder.encode(request.password())
        );

        passwordCredentialRepository.save(credential);

        return toResponse(savedUser);
    }

    @Transactional
        public LoginResult login(LoginRequest request) {

        String email = normalizeEmail(request.email());

        User user = userRepository.findByEmailIgnoreCase(email)
            .orElseThrow(() ->
                new IllegalArgumentException("Invalid email or password")
            );

        if (user.getStatus() != UserStatus.ACTIVE) {
            throw new IllegalStateException("Account is not active");
        }

        PasswordCredential credential =
            passwordCredentialRepository.findByUserId(user.getId())
                .orElseThrow(() ->
                    new IllegalArgumentException(
                        "Invalid email or password"
                    )
                );

        if (!passwordEncoder.matches(
                request.password(),
                credential.getPasswordHash()
        )) {
            throw new IllegalArgumentException(
                "Invalid email or password"
            );
        }

        String rawToken = generateSessionToken();

        Session session = new Session();
        session.setUser(user);
        session.setTokenHash(hashToken(rawToken));
        session.setExpiresAt(
            OffsetDateTime.now().plusDays(SESSION_DURATION_DAYS)
        );

        sessionRepository.save(session);

        return new LoginResult(
        rawToken,
        toResponse(user)
        );
    }

    @Transactional(readOnly = true)
public AuthResponse getCurrentUser(String sessionToken) {

    return toResponse(getActiveSession(sessionToken).getUser());
}

    @Transactional(readOnly = true)
    public java.util.UUID getCurrentUserId(String sessionToken) {
        return getActiveSession(sessionToken).getUser().getId();
    }

    private Session getActiveSession(String sessionToken) {

    if (sessionToken == null || sessionToken.isBlank()) {
        throw new AuthenticationException("Authentication required");
    }

    String tokenHash = hashToken(sessionToken);

    Session session = sessionRepository.findByTokenHash(tokenHash)
        .orElseThrow(() ->
            new AuthenticationException("Invalid session")
        );

    if (!session.isActive()) {
        throw new AuthenticationException(
            "Session expired or revoked"
        );
    }

    return session;
}
    private String generateSessionToken() {

        byte[] tokenBytes = new byte[SESSION_TOKEN_BYTES];
        secureRandom.nextBytes(tokenBytes);

        return Base64.getUrlEncoder()
            .withoutPadding()
            .encodeToString(tokenBytes);
    }

    private String hashToken(String token) {

        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");

            byte[] hash = digest.digest(
                token.getBytes(StandardCharsets.UTF_8)
            );

            return Base64.getUrlEncoder()
                .withoutPadding()
                .encodeToString(hash);

        } catch (NoSuchAlgorithmException e) {
            throw new IllegalStateException(
                "SHA-256 algorithm is unavailable",
                e
            );
        }
    }

    private String normalizeEmail(String email) {
        return email.trim().toLowerCase();
    }

    public record LoginResult(
    String sessionToken,
    AuthResponse authResponse
    ) {
    }

    private AuthResponse toResponse(User user) {

        Set<String> roles = user.getRoles()
            .stream()
            .map(Role::getName)
            .map(Enum::name)
            .collect(Collectors.toSet());

        return new AuthResponse(
            user.getId(),
            user.getEmail(),
            user.getDisplayName(),
            user.getPhone(),
            user.getStatus(),
            roles
        );
    }
    @Transactional
public void logout(String sessionToken) {

    if (sessionToken == null || sessionToken.isBlank()) {
        return;
    }

    String tokenHash = hashToken(sessionToken);

    sessionRepository.findByTokenHash(tokenHash)
        .ifPresent(session -> {
            if (session.getRevokedAt() == null) {
                session.setRevokedAt(OffsetDateTime.now());
                sessionRepository.save(session);
            }
        });
}
}
