package com.sunfuel.backend.charging.session.service;

import com.sunfuel.backend.charging.session.dto.ChargingSessionResponse;
import com.sunfuel.backend.charging.session.dto.StopChargingSessionRequest;
import com.sunfuel.backend.charging.session.entity.ChargingSession;
import com.sunfuel.backend.charging.session.entity.ChargingSessionStatus;
import com.sunfuel.backend.charging.session.repository.ChargingSessionRepository;
import com.sunfuel.backend.common.exception.ConflictException;
import com.sunfuel.backend.station.entity.ChargingStation;
import com.sunfuel.backend.station.repository.ChargingStationRepository;
import com.sunfuel.backend.user.entity.User;
import com.sunfuel.backend.user.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.OffsetDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class ChargingSessionService {

    private final ChargingSessionRepository chargingSessionRepository;
    private final UserRepository userRepository;
    private final ChargingStationRepository chargingStationRepository;

    public ChargingSessionService(
            ChargingSessionRepository chargingSessionRepository,
            UserRepository userRepository,
            ChargingStationRepository chargingStationRepository
    ) {
        this.chargingSessionRepository = chargingSessionRepository;
        this.userRepository = userRepository;
        this.chargingStationRepository = chargingStationRepository;
    }

    @Transactional
    public ChargingSessionResponse startSession(UUID userId, UUID chargingStationId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "User not found"));
        ChargingStation station = chargingStationRepository.findById(chargingStationId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Charging station not found"));

        if (chargingSessionRepository.findFirstByUser_IdAndStatus(userId, ChargingSessionStatus.ACTIVE).isPresent()) {
            throw new ConflictException("User already has an active charging session");
        }
        if ("OFFLINE".equals(station.getStatus())) {
            throw new ConflictException("Charging station is offline");
        }
        if (!"AVAILABLE".equals(station.getStatus())) {
            throw new ConflictException("Charging station is unavailable");
        }
        if (station.getAvailablePorts() == null || station.getAvailablePorts() <= 0) {
            throw new ConflictException("Charging station has no available ports");
        }

        station.setAvailablePorts(station.getAvailablePorts() - 1);
        if (station.getAvailablePorts() == 0) {
            station.setStatus("BUSY");
        }

        ChargingSession session = new ChargingSession();
        session.setUser(user);
        session.setChargingStation(station);
        session.setStatus(ChargingSessionStatus.ACTIVE);
        session.setStartedAt(OffsetDateTime.now());

        return toResponse(chargingSessionRepository.save(session));
    }

    @Transactional(readOnly = true)
    public Optional<ChargingSessionResponse> getActiveSession(UUID userId) {
        return chargingSessionRepository.findFirstByUser_IdAndStatus(userId, ChargingSessionStatus.ACTIVE)
                .map(this::toResponse);
    }

    @Transactional(readOnly = true)
    public List<ChargingSessionResponse> getHistory(UUID userId) {
        return chargingSessionRepository.findByUser_IdOrderByStartedAtDesc(userId)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional
    public ChargingSessionResponse stopSession(UUID userId, UUID sessionId, StopChargingSessionRequest request) {
        ChargingSession session = chargingSessionRepository.findById(sessionId)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Charging session not found"));

        if (!session.getUser().getId().equals(userId)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Charging session belongs to another user");
        }
        if (session.getStatus() != ChargingSessionStatus.ACTIVE) {
            throw new ConflictException("Charging session is already stopped");
        }

        session.setStatus(ChargingSessionStatus.COMPLETED);
        session.setEndedAt(OffsetDateTime.now());
        if (request != null) {
            session.setEnergyKwh(request.energyKwh());
            session.setCost(request.cost());
        }

        ChargingStation station = session.getChargingStation();
        int restoredPorts = Math.min(station.getTotalPorts(), station.getAvailablePorts() + 1);
        station.setAvailablePorts(restoredPorts);
        if (!"OFFLINE".equals(station.getStatus())) {
            station.setStatus("AVAILABLE");
        }

        return toResponse(session);
    }

    private ChargingSessionResponse toResponse(ChargingSession session) {
        ChargingStation station = session.getChargingStation();
        return new ChargingSessionResponse(
                session.getId(),
                station.getId(),
                station.getName(),
                station.getAddress(),
                session.getStatus(),
                session.getStartedAt(),
                session.getEndedAt(),
                session.getEnergyKwh(),
                session.getCost()
        );
    }
}
