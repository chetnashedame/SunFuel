package com.sunfuel.backend.charging.session.controller;

import com.sunfuel.backend.auth.service.AuthService;
import com.sunfuel.backend.charging.session.dto.ChargingSessionResponse;
import com.sunfuel.backend.charging.session.dto.StartChargingSessionRequest;
import com.sunfuel.backend.charging.session.dto.StopChargingSessionRequest;
import com.sunfuel.backend.charging.session.service.ChargingSessionService;
import com.sunfuel.backend.common.exception.AuthenticationException;
import com.sunfuel.backend.common.exception.ConflictException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/charging-sessions")
public class ChargingSessionController {

    private static final String SESSION_COOKIE = "SUNFUEL_SESSION";

    private final ChargingSessionService chargingSessionService;
    private final AuthService authService;

    public ChargingSessionController(ChargingSessionService chargingSessionService, AuthService authService) {
        this.chargingSessionService = chargingSessionService;
        this.authService = authService;
    }

    @PostMapping
    public ResponseEntity<ChargingSessionResponse> start(
            @Valid @RequestBody StartChargingSessionRequest request,
            HttpServletRequest servletRequest
    ) {
        ChargingSessionResponse response = chargingSessionService.startSession(
                authenticatedUserId(servletRequest), request.chargingStationId());
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/active")
    public ResponseEntity<ChargingSessionResponse> active(HttpServletRequest servletRequest) {
        return chargingSessionService.getActiveSession(authenticatedUserId(servletRequest))
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.noContent().build());
    }

    @GetMapping("/history")
    public List<ChargingSessionResponse> history(HttpServletRequest servletRequest) {
        return chargingSessionService.getHistory(authenticatedUserId(servletRequest));
    }

    @PostMapping("/{id}/stop")
    public ChargingSessionResponse stop(
            @PathVariable UUID id,
            @Valid @RequestBody(required = false) StopChargingSessionRequest request,
            HttpServletRequest servletRequest
    ) {
        return chargingSessionService.stopSession(authenticatedUserId(servletRequest), id, request);
    }

    @ExceptionHandler(AuthenticationException.class)
    public ResponseEntity<Map<String, String>> handleAuthentication(AuthenticationException exception) {
        return error(HttpStatus.UNAUTHORIZED, exception.getMessage());
    }

    @ExceptionHandler(ConflictException.class)
    public ResponseEntity<Map<String, String>> handleConflict(ConflictException exception) {
        return error(HttpStatus.CONFLICT, exception.getMessage());
    }

    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<Map<String, String>> handleResponseStatus(ResponseStatusException exception) {
        return error(HttpStatus.valueOf(exception.getStatusCode().value()), exception.getReason());
    }

    private UUID authenticatedUserId(HttpServletRequest request) {
        Cookie[] cookies = request.getCookies();
        if (cookies != null) {
            for (Cookie cookie : cookies) {
                if (SESSION_COOKIE.equals(cookie.getName())) {
                    return authService.getCurrentUserId(cookie.getValue());
                }
            }
        }
        throw new AuthenticationException("Authentication required");
    }

    private ResponseEntity<Map<String, String>> error(HttpStatus status, String message) {
        return ResponseEntity.status(status).body(Map.of("error", message));
    }
}
