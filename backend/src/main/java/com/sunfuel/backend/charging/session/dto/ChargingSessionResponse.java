package com.sunfuel.backend.charging.session.dto;

import com.sunfuel.backend.charging.session.entity.ChargingSessionStatus;
import java.math.BigDecimal;
import java.time.OffsetDateTime;
import java.util.UUID;

public record ChargingSessionResponse(
        UUID id,
        UUID chargingStationId,
        String stationName,
        String stationAddress,
        ChargingSessionStatus status,
        OffsetDateTime startedAt,
        OffsetDateTime endedAt,
        BigDecimal energyKwh,
        BigDecimal cost
) {
}
