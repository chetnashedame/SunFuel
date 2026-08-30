package com.sunfuel.backend.station.dto;

import java.math.BigDecimal;
import java.util.UUID;

public record ChargingStationResponse(
        UUID id,
        String name,
        String address,
        String city,
        Double latitude,
        Double longitude,
        String status,
        String chargerType,
        BigDecimal powerKw,
        Integer totalPorts,
        Integer availablePorts
) {}
