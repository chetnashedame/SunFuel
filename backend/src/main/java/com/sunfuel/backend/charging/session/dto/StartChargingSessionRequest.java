package com.sunfuel.backend.charging.session.dto;

import jakarta.validation.constraints.NotNull;
import java.util.UUID;

public record StartChargingSessionRequest(@NotNull UUID chargingStationId) {
}
