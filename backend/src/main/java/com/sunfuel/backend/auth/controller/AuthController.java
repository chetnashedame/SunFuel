package com.sunfuel.backend.auth.controller;

import com.sunfuel.backend.common.exception.AuthenticationException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import com.sunfuel.backend.auth.dto.AuthResponse;
import com.sunfuel.backend.auth.dto.LoginRequest;
import com.sunfuel.backend.auth.dto.RegisterRequest;
import com.sunfuel.backend.auth.service.AuthService;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseCookie;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private static final String SESSION_COOKIE = "SUNFUEL_SESSION";

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public AuthResponse register(
        @Valid @RequestBody RegisterRequest request
    ) {
        return authService.register(request);
    }

    @PostMapping("/login")
    public AuthResponse login(
        @Valid @RequestBody LoginRequest request,
        HttpServletResponse response
    ) {
        AuthService.LoginResult result =
            authService.login(request);

        ResponseCookie cookie = ResponseCookie
            .from(SESSION_COOKIE, result.sessionToken())
            .httpOnly(true)
            .secure(false)
            .sameSite("Lax")
            .path("/")
            .maxAge(60L * 60 * 24 * 30)
            .build();

        response.addHeader(
            "Set-Cookie",
            cookie.toString()
        );

        return result.authResponse();
    }
    @GetMapping("/me")
public AuthResponse me(HttpServletRequest request) {

    jakarta.servlet.http.Cookie[] cookies = request.getCookies();

    if (cookies == null) {
        throw new IllegalArgumentException("Authentication required");
    }

    for (jakarta.servlet.http.Cookie cookie : cookies) {

        if (SESSION_COOKIE.equals(cookie.getName())) {
            return authService.getCurrentUser(cookie.getValue());
        }
    }

    throw new IllegalArgumentException("Authentication required");
}
@PostMapping("/logout")
@ResponseStatus(HttpStatus.NO_CONTENT)
public void logout(
    HttpServletRequest request,
    HttpServletResponse response
) {

    jakarta.servlet.http.Cookie[] cookies = request.getCookies();

    if (cookies != null) {
        for (jakarta.servlet.http.Cookie cookie : cookies) {

            if (SESSION_COOKIE.equals(cookie.getName())) {
                authService.logout(cookie.getValue());
                break;
            }
        }
    }

    ResponseCookie expiredCookie = ResponseCookie
        .from(SESSION_COOKIE, "")
        .httpOnly(true)
        .secure(false)
        .sameSite("Lax")
        .path("/")
        .maxAge(0)
        .build();

    response.addHeader(
        "Set-Cookie",
        expiredCookie.toString()
    );
}
@ExceptionHandler(AuthenticationException.class)
@ResponseStatus(HttpStatus.UNAUTHORIZED)
public void handleAuthenticationException() {
}
}