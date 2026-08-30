package com.sunfuel.backend.charging.session.dto;

import jakarta.validation.constraints.DecimalMin;
import java.math.BigDecimal;

public record StopChargingSessionRequest(
        @DecimalMin(value = "0.0", inclusive = true) BigDecimal energyKwh,
        @DecimalMin(value = "0.0", inclusive = true) BigDecimal cost
) {
}
