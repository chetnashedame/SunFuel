package com.sunfuel.backend.charging.session.repository;

import com.sunfuel.backend.charging.session.entity.ChargingSession;
import com.sunfuel.backend.charging.session.entity.ChargingSessionStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ChargingSessionRepository extends JpaRepository<ChargingSession, UUID> {
    Optional<ChargingSession> findFirstByUser_IdAndStatus(UUID userId, ChargingSessionStatus status);
    List<ChargingSession> findByUser_IdOrderByStartedAtDesc(UUID userId);
    List<ChargingSession> findByChargingStation_IdAndStatus(UUID chargingStationId, ChargingSessionStatus status);
}
