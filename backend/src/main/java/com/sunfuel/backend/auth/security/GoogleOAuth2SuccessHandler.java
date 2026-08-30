package com.sunfuel.backend.auth.security;

import com.sunfuel.backend.auth.entity.AuthProvider;
import com.sunfuel.backend.auth.entity.Role;
import com.sunfuel.backend.auth.entity.RoleName;
import com.sunfuel.backend.auth.entity.Session;
import com.sunfuel.backend.auth.entity.UserIdentity;
import com.sunfuel.backend.auth.repository.RoleRepository;
import com.sunfuel.backend.auth.repository.SessionRepository;
import com.sunfuel.backend.auth.repository.UserIdentityRepository;
import com.sunfuel.backend.user.entity.User;
import com.sunfuel.backend.user.entity.UserStatus;
import com.sunfuel.backend.user.repository.UserRepository;

import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationSuccessHandler;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.io.IOException;
import java.time.OffsetDateTime;
import java.util.UUID;

@Component
public class GoogleOAuth2SuccessHandler
        extends SimpleUrlAuthenticationSuccessHandler {

    private static final int SESSION_DURATION_DAYS = 30;
    private static final String SESSION_COOKIE = "SUNFUEL_SESSION";

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final UserIdentityRepository userIdentityRepository;
    private final SessionRepository sessionRepository;

    public GoogleOAuth2SuccessHandler(
            UserRepository userRepository,
            RoleRepository roleRepository,
            UserIdentityRepository userIdentityRepository,
            SessionRepository sessionRepository
    ) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.userIdentityRepository = userIdentityRepository;
        this.sessionRepository = sessionRepository;
    }

    @Override
    @Transactional
    public void onAuthenticationSuccess(
            HttpServletRequest request,
            HttpServletResponse response,
            Authentication authentication
    ) throws IOException, ServletException {

        OAuth2User googleUser =
                (OAuth2User) authentication.getPrincipal();

        String rawEmail = googleUser.getAttribute("email");
String googleUserId = googleUser.getAttribute("sub");
String displayName = googleUser.getAttribute("name");

if (rawEmail == null || googleUserId == null) {
    response.sendError(
            HttpServletResponse.SC_UNAUTHORIZED,
            "Google account did not provide required information"
    );
    return;
}

final String email = rawEmail.trim().toLowerCase();

        User user = userIdentityRepository
                .findByProviderAndProviderUserId(
                        AuthProvider.GOOGLE,
                        googleUserId
                )
                .map(UserIdentity::getUser)
                .orElseGet(() ->
                        userRepository.findByEmailIgnoreCase(email)
                                .orElseGet(() -> createUser(
                                        email,
                                        displayName
                                ))
                );

        if (user.getStatus() != UserStatus.ACTIVE) {
            response.sendError(
                    HttpServletResponse.SC_FORBIDDEN,
                    "Account is not active"
            );
            return;
        }

        boolean identityExists =
                userIdentityRepository
                        .existsByProviderAndProviderUserId(
                                AuthProvider.GOOGLE,
                                googleUserId
                        );

        if (!identityExists) {
            UserIdentity identity = new UserIdentity();
            identity.setUser(user);
            identity.setProvider(AuthProvider.GOOGLE);
            identity.setProviderUserId(googleUserId);
            userIdentityRepository.save(identity);
        }

        String rawToken = createSession(user);

        Cookie cookie = new Cookie(SESSION_COOKIE, rawToken);
        cookie.setHttpOnly(true);
        cookie.setSecure(false);
        cookie.setPath("/");
        cookie.setMaxAge(60 * 60 * 24 * SESSION_DURATION_DAYS);

        response.addCookie(cookie);

        response.sendRedirect("/api/auth/me");
    }

    private User createUser(String email, String displayName) {

        Role userRole = roleRepository
                .findByName(RoleName.USER)
                .orElseThrow(() ->
                        new IllegalStateException(
                                "USER role is not configured"
                        )
                );

        User user = new User();
        user.setEmail(email);
        user.setDisplayName(displayName);
        user.setStatus(UserStatus.ACTIVE);
        user.getRoles().add(userRole);

        return userRepository.save(user);
    }

    private String createSession(User user) {

        byte[] tokenBytes = new byte[32];

        new java.security.SecureRandom()
                .nextBytes(tokenBytes);

        String rawToken =
                java.util.Base64.getUrlEncoder()
                        .withoutPadding()
                        .encodeToString(tokenBytes);

        Session session = new Session();
        session.setId(UUID.randomUUID());
        session.setUser(user);
        session.setTokenHash(hashToken(rawToken));
        session.setExpiresAt(
                OffsetDateTime.now()
                        .plusDays(SESSION_DURATION_DAYS)
        );

        sessionRepository.save(session);

        return rawToken;
    }

    private String hashToken(String token) {

        try {
            java.security.MessageDigest digest =
                    java.security.MessageDigest.getInstance("SHA-256");

            byte[] hash = digest.digest(
                    token.getBytes(
                            java.nio.charset.StandardCharsets.UTF_8
                    )
            );

            return java.util.Base64.getUrlEncoder()
                    .withoutPadding()
                    .encodeToString(hash);

        } catch (java.security.NoSuchAlgorithmException e) {
            throw new IllegalStateException(
                    "SHA-256 algorithm is unavailable",
                    e
            );
        }
    }
}